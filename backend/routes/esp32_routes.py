from flask import Blueprint, request, jsonify

# Create a Blueprint for the ESP32 IoT endpoint
# This helps keep our code modular and clean
esp32_bp = Blueprint('esp32_bp', __name__)

@esp32_bp.route('/api/bin', methods=['POST'])
def receive_bin_data():
    """
    POST API endpoint to receive JSON data from the ESP32.
    Example incoming JSON:
    {
      "binId": "BIN_01",
      "fillLevel": 75,
      "status": "Medium"
    }
    """
    # 1 & 2. Get and Parse JSON Data robustly (force=True handles missing headers from IoT devices)
    try:
        data = request.get_json(force=True)
    except Exception as e:
        return jsonify({"error": f"Invalid JSON format: {str(e)}"}), 400
    
    # 3. Validate required fields
    if not data or not data.get('binId'):
        return jsonify({"error": "Missing required field 'binId'"}), 400
        
    # 4. Print the received data in the terminal for debugging
    print("--- New Data Received from ESP32 ---")
    print(f"Bin ID: {data.get('binId')}")
    print(f"Fill Level: {data.get('fillLevel')}%")
    print(f"Status: {data.get('status')}")
    if 'organicPercentage' in data:
        print(f"Waste Type: Organic ({data.get('organicPercentage')}%) | Inorganic ({data.get('inorganicPercentage')}%)")
    if 'liquidDetected' in data:
        print(f"Liquid Detected: {'YES' if data.get('liquidDetected') else 'NO'}")
    print("------------------------------------")
    
    # 5. Store data in MongoDB (BinModel automatically adds a timestamp)
    try:
        from backend.models.bin import BinModel
        inserted_id = BinModel.create_bin(data)
        
        if inserted_id:
            # 6. Return a successful JSON response back to the ESP32
            return jsonify({
                "message": "Data received and saved to database successfully",
                "id": inserted_id
            }), 201
        else:
            return jsonify({"error": "Database connection failed"}), 500
            
    except Exception as e:
        print(f"Error saving to database: {e}")
        return jsonify({"error": "Internal server error"}), 500

