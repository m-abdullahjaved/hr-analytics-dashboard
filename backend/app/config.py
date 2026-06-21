import os
from pathlib import Path

from dotenv import load_dotenv

projectRoot = Path(__file__).resolve().parent.parent.parent
load_dotenv(projectRoot / ".env")


class Config:
    mongoUri = os.getenv("MONGO_URI")
    flaskEnv = os.getenv("FLASK_ENV", "development")
    corsOrigins = [
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "").split(",")
        if origin.strip()
    ]
