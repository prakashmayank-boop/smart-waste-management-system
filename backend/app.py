import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Custom JSON Encoder to handle MongoDB ObjectIds
from backend.utils.json_encoder import CustomJSONEncoder

# Import Blueprints
from backend.routes.health_routes import health_bp
from backend.routes.bin_routes import bin_bp
from backend.routes.dashboard_routes import dashboard_bp
from backend.routes.predict_routes import predict_bp
from backend.routes.esp32_routes import esp32_bp
from backend.routes.optimization_routes import optimization_bp

def create_app():
    app = Flask(__name__)
    
    # Enable CORS for the React frontend
    CORS(app)
    
    # Set custom JSON encoder
    app.json_encoder = CustomJSONEncoder
    # Note: For Flask 2.2+, use app.json_provider_class or app.json.default 
    # Flask 3.0+ uses app.json
    app.json.default = CustomJSONEncoder().default
    
    # Register Blueprints
    app.register_blueprint(health_bp, url_prefix='/api/health')
    app.register_blueprint(bin_bp, url_prefix='/api/bins')
    app.register_blueprint(dashboard_bp, url_prefix='/api/dashboard')
    app.register_blueprint(predict_bp, url_prefix='/api/predict')
    app.register_blueprint(optimization_bp, url_prefix='/api/optimization')
    
    # Register the ESP32 endpoint (no url_prefix needed as it's defined in the route)
    app.register_blueprint(esp32_bp)
    
    return app

app = create_app()

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    # Run the Flask app
    app.run(host='0.0.0.0', port=5000)
