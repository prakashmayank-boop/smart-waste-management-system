from pymongo import MongoClient
from datetime import datetime, timedelta, timezone
import random

def seed_real_time_data():
    try:
        client = MongoClient("mongodb://localhost:27017/")
        db = client.smart_waste_db
        bins_col = db.bins
        
        # Clear existing
        bins_col.delete_many({})
        
        # 2 Smart Bins
        bin_ids = ["BIN_01", "BIN_02"]
        
        # Generate some historical data for predictions to work
        for bid in bin_ids:
            # Base data for the bin
            base_fill = random.randint(40, 60)
            base_organic = random.randint(30, 80)
            distance = 5 if bid == "BIN_01" else 12
            
            # Create 5 historical points per bin
            for i in range(5):
                timestamp = datetime.now(timezone.utc) - timedelta(hours=(5-i))
                fill = base_fill + (i * random.randint(5, 10))
                if fill > 100: fill = 100
                
                doc = {
                    "binId": bid,
                    "fillLevel": fill,
                    "organicPercentage": base_organic + random.randint(-5, 5),
                    "inorganicPercentage": 100 - base_organic,
                    "liquidDetected": random.choice([True, False]),
                    "distance": distance,
                    "status": "Critical" if fill >= 80 else "Active",
                    "timestamp": timestamp,
                    "location": {"lat": 28.6139 + (random.random()*0.01), "lng": 77.2090 + (random.random()*0.01)}
                }
                bins_col.insert_one(doc)
        
        print("Successfully seeded MongoDB with REAL-TIME waste data for 2 smart bins.")
        
    except Exception as e:
        print(f"Error seeding database: {e}")

if __name__ == "__main__":
    seed_real_time_data()
