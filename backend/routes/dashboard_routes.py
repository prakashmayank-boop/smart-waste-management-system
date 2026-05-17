from flask import Blueprint
from backend.services.dashboard_service import get_dashboard_statistics
from backend.utils.response import success_response, error_response

dashboard_bp = Blueprint('dashboard_bp', __name__)

@dashboard_bp.route('/stats', methods=['GET'])
def get_dashboard_stats():
    """
    Get dashboard statistics for the frontend.
    """
    try:
        stats = get_dashboard_statistics()
        return success_response(stats, "Dashboard statistics retrieved successfully")
    except Exception as e:
        return error_response(f"Failed to retrieve dashboard statistics: {str(e)}", 500)
