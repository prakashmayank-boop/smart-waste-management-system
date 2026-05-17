from flask import Blueprint, request
from backend.models.bin import BinModel
from backend.utils.response import success_response, error_response

bin_bp = Blueprint('bin_bp', __name__)

@bin_bp.route('/add', methods=['POST'])
def add_bin():
    """
    Add a new bin or sensor reading.
    Expected JSON: { "binId": "B-001", "fillLevel": 45, "status": "active", "location": {...} }
    """
    data = request.get_json()
    
    if not data or not data.get('binId'):
        return error_response("Missing required field 'binId'", 400)
        
    inserted_id = BinModel.create_bin(data)
    if inserted_id:
        return success_response({"id": inserted_id}, "Bin data added successfully", 201)
    
    return error_response("Failed to add bin data", 500)

@bin_bp.route('/', methods=['GET'])
def get_all_bins():
    """
    Fetch all bins data.
    """
    bins = BinModel.get_all_bins()
    return success_response(bins, "Bins retrieved successfully")

@bin_bp.route('/critical', methods=['GET'])
def get_critical_bins():
    """
    Get bins that have a fill level >= 80%.
    """
    critical_bins = BinModel.get_critical_bins(threshold=80)
    return success_response(critical_bins, "Critical bins retrieved successfully")

@bin_bp.route('/<id>', methods=['DELETE'])
def delete_bin(id):
    """
    Delete a bin by its MongoDB ObjectId.
    """
    success = BinModel.delete_bin(id)
    if success:
        return success_response(None, "Bin deleted successfully")
    return error_response("Bin not found or failed to delete", 404)

@bin_bp.route('/<id>', methods=['PUT'])
def update_bin(id):
    """
    Update a bin's data by its MongoDB ObjectId.
    """
    data = request.get_json()
    success = BinModel.update_bin(id, data)
    if success:
        return success_response(None, "Bin updated successfully")
    return error_response("Bin not found or failed to update", 404)
