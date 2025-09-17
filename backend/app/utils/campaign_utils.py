from datetime import datetime
from sqlalchemy.orm import Session
from app.models import models

def calculate_discounted_price(original_price: float, discount_type: str, discount_value: float) -> float:
    """Calculate the discounted price based on the discount type and value."""
    if discount_type == "percentage":
        return round(original_price * (1 - discount_value / 100), 2)
    else:  # fixed
        return max(0, round(original_price - discount_value, 2))

def update_product_campaign(db: Session, product: models.Product, campaign: models.Campaign | None = None) -> None:
    """Update a product's campaign and discounted price."""
    if campaign and campaign.status == "live":
        # Apply the campaign
        product.active_campaign_id = campaign.campaign_id
        product.discounted_price = calculate_discounted_price(
            product.price,
            campaign.discount_type,
            campaign.discount_value
        )
    else:
        # Remove campaign
        product.active_campaign_id = None
        product.discounted_price = None
    
    db.commit()

def check_campaign_validity(campaign: models.Campaign) -> bool:
    """Check if a campaign is currently valid based on dates."""
    current_date = datetime.now().date()
    return (
        campaign.status == "live" and
        campaign.start_date <= current_date <= campaign.end_date
    )

def refresh_campaign_status(db: Session, campaign: models.Campaign) -> None:
    """Update campaign status based on dates and update associated products."""
    is_valid = check_campaign_validity(campaign)
    
    if not is_valid and campaign.status == "live":
        # Campaign has expired or been deactivated
        campaign.status = "inactive"
        
        # Remove campaign from all associated products
        for product in campaign.products:
            update_product_campaign(db, product, None)
    
    db.commit()
