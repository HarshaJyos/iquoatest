from fastapi import FastAPI, Depends, HTTPException, Security, status
from fastapi.security.api_key import APIKeyHeader
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from datetime import datetime
import os

from app.utils.campaign_utils import refresh_campaign_status, check_campaign_validity, update_product_campaign

from app.database.database import engine, get_db
from app.models import models, schemas
from app.database.seed import seed_products
from app.utils.qr_generator import generate_qr_code

# Create database tables
models.Base.metadata.create_all(bind=engine)

# Seed the database with sample data
seed_products()

app = FastAPI()

# Mount static files directory
app.mount("/static", StaticFiles(directory="static"), name="static")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Key Security
API_KEY = "your-secret-api-key"  # In production, use environment variables
api_key_header = APIKeyHeader(name="X-API-Key")

async def get_api_key(api_key: str = Security(api_key_header)):
    if api_key != API_KEY:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Could not validate API key"
        )
    return api_key

# Product endpoints
@app.get("/products", response_model=list[schemas.ProductWithCampaign])
def get_products(db: Session = Depends(get_db)):
    products = db.query(models.Product).all()
    # Update campaign statuses before returning products
    campaigns = db.query(models.Campaign).filter(models.Campaign.status == "live").all()
    for campaign in campaigns:
        refresh_campaign_status(db, campaign)
    return products

@app.post("/products/{sku}/apply-campaign")
async def apply_campaign_to_product(
    sku: str,
    campaign_id: int,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    product = db.query(models.Product).filter(models.Product.sku == sku).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    campaign = db.query(models.Campaign).filter(models.Campaign.campaign_id == campaign_id).first()
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    if campaign.status != "live":
        raise HTTPException(status_code=400, detail="Campaign is not live")
    
    if not check_campaign_validity(campaign):
        raise HTTPException(status_code=400, detail="Campaign is not valid")
    
    # Remove any existing campaign
    if product.active_campaign_id:
        update_product_campaign(db, product, None)
    
    # Apply new campaign
    update_product_campaign(db, product, campaign)
    
    return {"message": "Campaign applied successfully"}

@app.delete("/products/{sku}/remove-campaign")
async def remove_campaign_from_product(
    sku: str,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    product = db.query(models.Product).filter(models.Product.sku == sku).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_product_campaign(db, product, None)
    return {"message": "Campaign removed successfully"}

# Campaign endpoints
@app.post("/campaigns/", response_model=schemas.Campaign)
async def create_campaign(
    campaign: schemas.CampaignCreate,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    db_campaign = models.Campaign(**campaign.model_dump())
    db.add(db_campaign)
    db.commit()
    db.refresh(db_campaign)
    return db_campaign

@app.get("/campaigns/", response_model=list[schemas.Campaign])
async def get_campaigns(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    campaigns = db.query(models.Campaign).offset(skip).limit(limit).all()
    return campaigns

@app.get("/campaigns/{campaign_id}", response_model=schemas.Campaign)
async def get_campaign(
    campaign_id: int,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    campaign = db.query(models.Campaign).filter(models.Campaign.campaign_id == campaign_id).first()
    if campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return campaign

@app.put("/campaigns/{campaign_id}", response_model=schemas.Campaign)
async def update_campaign(
    campaign_id: int,
    campaign: schemas.CampaignUpdate,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    db_campaign = db.query(models.Campaign).filter(models.Campaign.campaign_id == campaign_id).first()
    if db_campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    update_data = campaign.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_campaign, field, value)
    
    db.commit()
    db.refresh(db_campaign)
    return db_campaign

@app.delete("/campaigns/{campaign_id}")
async def delete_campaign(
    campaign_id: int,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    campaign = db.query(models.Campaign).filter(models.Campaign.campaign_id == campaign_id).first()
    if campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    db.delete(campaign)
    db.commit()
    return {"message": "Campaign deleted successfully"}

@app.post("/campaigns/{campaign_id}/publish")
async def publish_campaign(
    campaign_id: int,
    db: Session = Depends(get_db),
    api_key: str = Depends(get_api_key)
):
    campaign = db.query(models.Campaign).filter(models.Campaign.campaign_id == campaign_id).first()
    if campaign is None:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    # Generate public URL
    base_url = "https://example.com/campaigns"  # Replace with your actual domain
    public_url = f"{base_url}/{campaign_id}"
    
    # Generate QR code
    qr_code_url = generate_qr_code(public_url, campaign_id)
    
    # Update campaign
    campaign.status = "live"
    campaign.public_url = public_url
    campaign.qr_code_url = qr_code_url
    
    db.commit()
    db.refresh(campaign)
    
    return {
        "message": "Campaign published successfully",
        "public_url": public_url,
        "qr_code_url": qr_code_url
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000)
