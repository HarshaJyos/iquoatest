from sqlalchemy import Column, String, Float, Integer, Date, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database.database import Base

class Product(Base):
    __tablename__ = "products"

    sku = Column(String, primary_key=True, index=True)
    product_name = Column(String, nullable=False)
    price = Column(Float, nullable=False)
    image_url = Column(String)
    active_campaign_id = Column(Integer, ForeignKey('campaigns.campaign_id'), nullable=True)
    discounted_price = Column(Float, nullable=True)

    # Relationship
    active_campaign = relationship("Campaign", back_populates="products")

class Campaign(Base):
    __tablename__ = "campaigns"

    campaign_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(String)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    discount_type = Column(String, nullable=False)  # e.g., 'percentage', 'fixed'
    discount_value = Column(Float, nullable=False)
    status = Column(String, nullable=False)  # e.g., 'active', 'inactive', 'draft'
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    public_url = Column(String, nullable=True)
    qr_code_url = Column(String, nullable=True)

    # Relationship
    products = relationship("Product", back_populates="active_campaign")
