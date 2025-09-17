from sqlalchemy import Column, Integer, String, Float, ForeignKey, Enum, DateTime
from sqlalchemy.orm import relationship
from database.database import Base
from datetime import datetime
import enum

class DiscountType(str, enum.Enum):
    percentage = "percentage"
    fixed = "fixed"

class CampaignStatus(str, enum.Enum):
    draft = "draft"
    live = "live"
    inactive = "inactive"

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    sku = Column(String, unique=True, index=True)
    product_name = Column(String, index=True)
    price = Column(Float)
    image_url = Column(String)
    active_campaign_id = Column(Integer, ForeignKey("campaigns.campaign_id"), nullable=True)
    discounted_price = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    active_campaign = relationship("Campaign", foreign_keys=[active_campaign_id])

class Campaign(Base):
    __tablename__ = "campaigns"

    campaign_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(String)
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    discount_type = Column(Enum(DiscountType))
    discount_value = Column(Float)
    status = Column(Enum(CampaignStatus), default=CampaignStatus.draft)
    public_url = Column(String, nullable=True)
    qr_code_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
