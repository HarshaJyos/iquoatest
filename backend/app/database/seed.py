from sqlalchemy.orm import Session
from app.database.database import SessionLocal
from app.models.models import Product
import random

# Sample product names
products = [
    "Blue T-shirt",
    "Wireless Mouse",
    "Mechanical Keyboard",
    "Gaming Headset",
    "Laptop Backpack",
    "Smart Watch",
    "Bluetooth Speaker",
    "USB-C Hub",
    "Ergonomic Mouse Pad",
    "Desk Lamp"
]

def seed_products():
    db = SessionLocal()
    try:
        # Check if products already exist
        existing_products = db.query(Product).count()
        if existing_products > 0:
            print("Products table already has data. Skipping seeding.")
            return

        # Create sample products
        for i in range(10):
            sku = f"P{str(i+1).zfill(3)}"  # P001, P002, etc.
            price = round(random.uniform(5, 200), 2)
            image_url = f"https://picsum.photos/id/{i+1}/300/300"  # Using Lorem Picsum for placeholder images
            
            product = Product(
                sku=sku,
                product_name=products[i],
                price=price,
                image_url=image_url
            )
            db.add(product)
        
        db.commit()
        print("Successfully added sample products to the database!")
    
    except Exception as e:
        print(f"Error seeding products: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_products()
