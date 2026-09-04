"""
Metadata & Health Router
Provides endpoints for health checks, canonical product catalog, and model benchmark statistics.
"""
from fastapi import APIRouter
from backend.app.config import settings
from backend.app.models.schemas import HealthResponse, ProductsCatalogResponse, ModelStatsResponse
from backend.app.services.rule_engine import rule_engine
from backend.app.services.databricks_client import databricks_client

router = APIRouter(prefix="/api", tags=["Metadata"])

@router.get("/health", response_model=HealthResponse)
async def get_health() -> HealthResponse:
    databricks_active = databricks_client.is_configured()
    return HealthResponse(
        status="ok",
        service="basketiq-recommendation-api",
        version=settings.APP_VERSION,
        databricks_configured=databricks_active,
        databricks_status="connected" if databricks_active else "standby_local_fp_growth_engine",
        rules_loaded=len(rule_engine.parsed_rules),
        products_count=len(rule_engine.products_catalog)
    )

@router.get("/products", response_model=ProductsCatalogResponse)
async def get_products() -> ProductsCatalogResponse:
    return rule_engine.get_products_catalog()

@router.get("/stats", response_model=ModelStatsResponse)
async def get_stats() -> ModelStatsResponse:
    return rule_engine.get_model_stats()
