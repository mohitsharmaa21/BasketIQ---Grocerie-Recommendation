"""
BasketIQ Configuration Layer
Centralizes all environment configuration, Databricks endpoint settings,
and filesystem resource locations.
"""
from typing import List, Optional
import os
from pathlib import Path
from dataclasses import dataclass, field
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")
DATA_DIR = BASE_DIR / "data"

@dataclass
class Settings:
    # App Settings
    APP_NAME: str = "BasketIQ Recommendation Engine"
    APP_VERSION: str = "1.0.0"
    APP_ENV: str = os.getenv("APP_ENV", "development")
    DEBUG: bool = os.getenv("DEBUG", "true").lower() in ("true", "1", "yes")
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    
    # CORS
    CORS_ORIGINS: List[str] = field(default_factory=lambda: [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "*"
    ])

    # Databricks Serving Endpoint Configuration
    # Safe fallback: if empty or None, uses the authentic local FP-Growth 261 rule engine
    DATABRICKS_ENDPOINT_URL: Optional[str] = os.getenv("DATABRICKS_ENDPOINT_URL") or None
    DATABRICKS_TOKEN: Optional[str] = os.getenv("DATABRICKS_TOKEN") or None
    DATABRICKS_REQUEST_FORMAT: str = os.getenv("DATABRICKS_REQUEST_FORMAT", "dataframe_split")
    DATABRICKS_TIMEOUT_SECONDS: float = float(os.getenv("DATABRICKS_TIMEOUT_SECONDS", "10.0"))

    # Data file paths
    RULES_CSV_PATH: str = os.getenv("RULES_CSV_PATH", str(DATA_DIR / "fp_growth_261_rules_complete.csv"))
    PRODUCTS_JSON_PATH: str = os.getenv("PRODUCTS_JSON_PATH", str(DATA_DIR / "products.json"))
    DATASET_CSV_PATH: str = os.getenv("DATASET_CSV_PATH", str(DATA_DIR / "groceries_dataset.csv"))

    # Model parameters from real FP-Growth pipeline
    MIN_SUPPORT: float = 0.005
    MIN_CONFIDENCE: float = 0.30
    MIN_LIFT: float = 2.00
    TOTAL_TRANSACTIONS: int = 9835
    TOTAL_PRODUCTS: int = 169
    FREQUENT_ITEMSETS: int = 1001
    TOTAL_RULES: int = 261

settings = Settings()
