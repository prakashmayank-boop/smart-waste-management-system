from pymongo import MongoClient
import os

def reset_database():
    try:
        # Connect to local MongoDB
        client = MongoClient("mongodb://localhost:27017/")
        db = client.smart_waste_db
        
        # Clear the bins collection
        result = db.bins.delete_many({})
        print(f"Successfully cleared {result.deleted_count} records from 'bins' collection.")
        
    except Exception as e:
        print(f"Error resetting database: {e}")

if __name__ == "__main__":
    reset_database()
