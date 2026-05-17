from flask import Blueprint
from backend.utils.response import success_response
from backend.services.optimization_service import OptimizationService

optimization_bp = Blueprint('optimization_bp', __name__)

@optimization_bp.route('/', methods=['GET'])
def get_optimized_route():
    """
    Get dynamic AI-optimized collection route.
    """
    result = OptimizationService.calculate_optimized_route()
    return success_response(result, "Optimized route calculated successfully")
