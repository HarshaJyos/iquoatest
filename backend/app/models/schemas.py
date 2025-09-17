from pydantic import BaseModel, Field
from datetime import date
from typing import Optional

class ProductBase(BaseModel):
    sku: str
    product_name: str
    price: float
    image_url: str | None = None
    active_campaign_id: int | None = None
    discounted_price: float | None = None

    class Config:
        from_attributes = True

class ProductWithCampaign(ProductBase):
    active_campaign: Optional['Campaign'] = None

class CampaignBase(BaseModel):
    name: str
    description: Optional[str] = None
    start_date: date
    end_date: date
    discount_type: str = Field(..., pattern="^(percentage|fixed)$")
    discount_value: float
    status: str = Field(default="draft", pattern="^(draft|live|inactive)$")

class CampaignCreate(CampaignBase):
    pass

class CampaignUpdate(CampaignBase):
    name: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    discount_type: Optional[str] = Field(None, pattern="^(percentage|fixed)$")
    discount_value: Optional[float] = None
    status: Optional[str] = Field(None, pattern="^(draft|live|inactive)$")

class Campaign(CampaignBase):
    campaign_id: int
    public_url: Optional[str] = None
    qr_code_url: Optional[str] = None

    class Config:
        from_attributes = True
