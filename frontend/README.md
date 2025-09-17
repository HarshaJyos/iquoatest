# IQUA Project

This project consists of three main components:

- `frontend/`: Frontend application
- `backend/`: Backend API service built with FastAPI
- `infra/`: Infrastructure configuration and deployment scripts

## Setup

### Backend (FastAPI)

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows use: .\venv\Scripts\activate
```

2. Install dependencies:
```bash
cd backend
pip install -r requirements.txt
```

3. Run the development server:
```bash
uvicorn main:app --reload
```

## Project Structure

```
.
├── frontend/       # Frontend application
├── backend/        # FastAPI backend service
└── infra/         # Infrastructure configuration
```

## Development

More details about development workflow and guidelines will be added as the project evolves.
