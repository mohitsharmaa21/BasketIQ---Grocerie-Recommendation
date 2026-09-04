"""
BasketIQ FastAPI Main Application
"""
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.config import settings
from backend.app.routes import recommendations, meta
from backend.app.services.rule_engine import rule_engine
from backend.app.services.databricks_client import databricks_client

logging.basicConfig(
    level=logging.INFO if not settings.DEBUG else logging.DEBUG,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("basketiq")

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"Starting {settings.APP_NAME} v{settings.APP_VERSION}")
    logger.info(f"Loaded {len(rule_engine.parsed_rules)} authentic FP-Growth rules.")
    logger.info(f"Loaded {len(rule_engine.products_catalog)} grocery products across {len(rule_engine.categories)} categories.")
    if databricks_client.is_configured():
        logger.info(f"Databricks Serving Endpoint configured: {settings.DATABRICKS_ENDPOINT_URL}")
    else:
        logger.info("Databricks Serving Endpoint not configured. Running in Standby Mode with Authentic 261 FP-Growth Rule Engine.")
    yield
    logger.info("Shutting down BasketIQ backend.")

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Production-grade Market Basket Analysis & Grocery Recommendation Engine powered by FP-Growth.",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(recommendations.router)
app.include_router(meta.router)

@app.get("/")
async def root():
    return {
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "operational",
        "docs_url": "/docs",
        "endpoints": {
            "health": "/api/health",
            "products": "/api/products",
            "stats": "/api/stats",
            "recommendations": "POST /api/recommendations"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "backend.app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG
    )
