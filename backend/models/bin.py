from datetime import datetime, timezone
from bson import ObjectId
from backend.config.db import db

class BinModel:
    """
    Data Access Object for the 'bins' collection.
    """
    collection = db.bins if db is not None else None

    @classmethod
    def create_bin(cls, bin_data):
        if cls.collection is None:
            return None
            
        bin_data['timestamp'] = datetime.now(timezone.utc)
        result = cls.collection.insert_one(bin_data)
        return str(result.inserted_id)

    @classmethod
    def get_all_bins(cls):
        if cls.collection is None:
            return []
        # Sort by timestamp descending
        return list(cls.collection.find().sort("timestamp", -1))

    @classmethod
    def get_critical_bins(cls, threshold=80):
        if cls.collection is None:
            return []
        # Find bins where fillLevel is greater than or equal to threshold
        return list(cls.collection.find({"fillLevel": {"$gte": threshold}}).sort("fillLevel", -1))

    @classmethod
    def delete_bin(cls, bin_id):
        if cls.collection is None:
            return False
        try:
            result = cls.collection.delete_one({"_id": ObjectId(bin_id)})
            return result.deleted_count > 0
        except Exception:
            return False

    @classmethod
    def update_bin(cls, bin_id, update_data):
        if cls.collection is None:
            return False
        try:
            update_data['last_updated'] = datetime.now(timezone.utc)
            result = cls.collection.update_one(
                {"_id": ObjectId(bin_id)},
                {"$set": update_data}
            )
            return result.modified_count > 0
        except Exception:
            return False
