from flask import Blueprint
from backend.utils.response import success_response
from backend.services.prediction_service import PredictionService

predict_bp = Blueprint('predict_bp', __name__)

@predict_bp.route('/', methods=['GET'])
def predict_waste_levels():
    """
    AI Prediction API.
    Returns real predictions based on historical MongoDB data.
    """
    result = PredictionService.calculate_predictions()
    return success_response(result, "AI Predictions retrieved successfully")
