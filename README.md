# IQUA - Campaign Management System

A full-stack application for managing product campaigns with QR code generation capabilities.

## Project Structure

```
iqua/
├── backend/               # FastAPI backend server
│   ├── app/
│   │   ├── database/     # Database configuration and models
│   │   ├── models/       # Data models and schemas
│   │   └── utils/        # Utility functions
│   ├── static/           # Static files (QR codes)
│   └── main.py          # Main application file
├── frontend/             # Frontend application
├── infra/               # Infrastructure configuration
└── README.md           # Project documentation
```

## Backend

The backend is built with FastAPI and provides the following features:
- Product management
- Campaign management with CRUD operations
- QR code generation for campaigns
- API key authentication
- CORS support

For detailed API documentation, see `backend/API_DOCUMENTATION.md`.

### Prerequisites
- Python 3.8+
- Virtual environment
- SQLite

### Setup and Running
1. Create and activate virtual environment:
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate  # Windows
source venv/bin/activate # Linux/Mac
```

2. Install dependencies:
```bash
pip install fastapi uvicorn sqlalchemy python-dotenv qrcode pillow python-jose
```

3. Start the server:
```bash
uvicorn main:app --host localhost --port 8001
```

## Frontend

The frontend section is ready for implementation. It will be built using modern web technologies.

### Planned Features
- Product catalog management
- Campaign creation and management
- QR code visualization
- Campaign analytics dashboard

## Infrastructure

The infrastructure directory contains configuration for deployment and infrastructure management.

### Planned Configuration
- Deployment scripts
- Environment configuration
- CI/CD pipeline definitions

## Development

### Environment Variables
Create a `.env` file in the backend directory with the following variables:
```
API_KEY=your-secret-api-key
DATABASE_URL=sqlite:///./sql_app.db
```

### API Documentation
The API documentation is available at:
- Swagger UI: http://localhost:8001/docs
- ReDoc: http://localhost:8001/redoc

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Submit a pull request

## License

This project is licensed under the MIT License.
