from pymongo import MongoClient

from app.config import Config

_client = None


def getDb():
    global _client
    if _client is None:
        _client = MongoClient(Config.mongoUri)
    return _client.get_default_database()
