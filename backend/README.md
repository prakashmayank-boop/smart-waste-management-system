# Smart Urban Waste Intelligence System - Backend

This is the backend for the Smart Urban Waste Intelligence System, built with **Flask** and connected to **MongoDB Community Server**. It provides RESTful APIs for the frontend React dashboard.

## Folder Structure

```
backend/
├── app.py                  # Main application entry point
├── config/
│   └── db.py               # MongoDB connection configuration
├── models/
│   └── bin.py              # Data Access Object for 'bins' collection
├── routes/                 # Flask Blueprints for endpoints
│   ├── bin_routes.py
│   ├── dashboard_routes.py
│   ├── health_routes.py
│   └── predict_routes.py
├── services/
│   └── dashboard_service.py # Business logic for dashboard stats
├── utils/
│   ├── json_encoder.py     # Custom JSON encoder for MongoDB ObjectIds
│   └── response.py         # Standardized API response wrappers
├── requirements.txt        # Python dependencies
└── .env                    # Environment variables
```

## Setup Instructions

### 1. Prerequisites
- Python 3.8+
- MongoDB Community Server running locally (default port `27017`)

### 2. Install Dependencies
Navigate to the `backend` folder and run:
```bash
pip install -r requirements.txt
```

### 3. Environment Variables
Make sure you have a `.env` file in the `backend` directory (already created) with the following:
```env
FLASK_APP=app.py
FLASK_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/
```

### 4. Run the Server
From the root of the project (or inside `backend` if running `python app.py`), you can start the application using:
```bash
python -m backend.app
```
*Note: Make sure your Python path points to the root of the project so `backend.xxx` imports work properly.*

---

## API Endpoints & Sample Requests

### 1. Health Check
`GET /api/health`
**Response:**
```json
{
  "success": true,
  "message": "System is healthy",
  "data": {
    "server": "online",
    "database": "connected"
  }
}
```

### 2. Add Bin Data
`POST /api/bins/add`
**Request Body:**
```json
{
  "binId": "B-001",
  "fillLevel": 45,
  "status": "active",
  "location": {"lat": 12.9716, "lng": 77.5946},
  "temperature": 28.5,
  "gasLevel": 12
}
```

### 3. Get All Bins
`GET /api/bins`

### 4. Get Critical Bins
`GET /api/bins/critical`

### 5. Get Dashboard Stats
`GET /api/dashboard/stats`
**Response:**
```json
{
  "success": true,
  "data": {
    "totalBins": 10,
    "criticalBins": 2,
    "averageFillLevel": 56.5,
    "activeAlerts": 3
  }
}
```

### 6. AI Prediction Placeholder
`GET /api/predict`

### 7. Delete Bin
`DELETE /api/bins/<mongodb_id>`

### 8. Update Bin
`PUT /api/bins/<mongodb_id>`
**Request Body:**
```json
{
  "fillLevel": 85,
  "status": "needs_maintenance"
}
```
