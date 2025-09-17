import qrcode
import os

def generate_qr_code(url: str, campaign_id: int) -> str:
    """Generate QR code for campaign URL and return the file path."""
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    # Create QR code image
    img = qr.make_image(fill_color="black", back_color="white")
    
    # Save QR code
    static_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'static', 'qrcodes')
    os.makedirs(static_dir, exist_ok=True)
    
    file_path = os.path.join(static_dir, f'campaign_{campaign_id}.png')
    img.save(file_path)
    
    return f'/static/qrcodes/campaign_{campaign_id}.png'
