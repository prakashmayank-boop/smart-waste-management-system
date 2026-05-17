import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
DB_NAME = "smart_waste_db"

def get_db():
    """
    Establish connection to MongoDB Community Server and return the database instance.
    """
    try:
        client = MongoClient(MONGO_URI)
        # Check connection
        client.admin.command('ping')
        print("Connected successfully to MongoDB.")
        return client[DB_NAME]
    except Exception as e:
        print(f"Error connecting to MongoDB: {e}")
        return None

db = get_db()
