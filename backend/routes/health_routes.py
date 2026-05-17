from flask import Blueprint
from backend.utils.response import success_response, error_response
from backend.config.db import db

health_bp = Blueprint('health_bp', __name__)

@health_bp.route('/', methods=['GET'])
def health_check():
    """
    Health Check API
    Verifies if the backend server and MongoDB are running properly.
    """
    status = {
        "server": "online",
        "database": "connected" if db is not None else "disconnected"
    }
    
    if db is None:
        return error_response("Database connection failed", 503)
        
    return success_response(data=status, message="System is healthy")
