from flask import jsonify

def success_response(data=None, message="Success", status_code=200):
    """
    Standard JSON format for successful responses.
    """
    response = {
        "success": True,
        "message": message
    }
    if data is not None:
        response["data"] = data
    return jsonify(response), status_code

def error_response(message="An error occurred", status_code=400):
    """
    Standard JSON format for error responses.
    """
    return jsonify({
        "success": False,
        "error": message
    }), status_code
