"""
Recommendations Router
Handles POST /api/recommendations with input validation, vocabulary verification,
routing to Databricks or authentic local FP-Growth engine, and response formatting.
"""
import time
import logging
from fastapi import APIRouter, HTTPException, status
from backend.app.models.schemas import RecommendationRequest, RecommendationResponse
from backend.app.services.rule_engine import rule_engine
from backend.app.services.databricks_client import databricks_client

router = APIRouter(prefix="/api", tags=["Recommendations"])
logger = logging.getLogger(__name__)

@router.post("/recommendations", response_model=RecommendationResponse)
async def get_recommendations(request: RecommendationRequest) -> RecommendationResponse:
    start_time = time.perf_counter()
    
    # 1. Validate items against canonical 169 product catalog
    valid_items, invalid_items = rule_engine.validate_items(request.items)
    
    if invalid_items:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unrecognized product(s): {', '.join(invalid_items)}. Please select items from the verified grocery catalog."
        )
        
    if not valid_items:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Your basket contains no recognizable grocery items."
        )

    # 2. Query Databricks if configured, else fallback to authentic local rule engine
    source = "local_fp_growth_engine"
    recommendations = []
    
    if databricks_client.is_configured():
        try:
            recommendations, source = await databricks_client.get_recommendations(
                items=valid_items,
                top_n=request.top_n
            )
        except TimeoutError as exc:
            logger.warning(f"Databricks endpoint timed out: {exc}. Falling back to authentic local FP-Growth engine.")
            recommendations = rule_engine.find_recommendations(
                basket=valid_items,
                top_n=request.top_n
            )
            source = "local_fp_growth_engine (fallback)"
        except Exception as exc:
            logger.warning(f"Databricks service temporary exception: {exc}. Falling back to authentic local FP-Growth engine.")
            recommendations = rule_engine.find_recommendations(
                basket=valid_items,
                top_n=request.top_n
            )
            source = "local_fp_growth_engine (fallback)"
    else:
        # Development / Standby Mode: Use the authentic 261 FP-Growth rules
        recommendations = rule_engine.find_recommendations(
            basket=valid_items,
            top_n=request.top_n
        )
        source = "local_fp_growth_engine"

    execution_ms = round((time.perf_counter() - start_time) * 1000, 2)

    return RecommendationResponse(
        recommendations=recommendations,
        count=len(recommendations),
        basket=valid_items,
        source=source,
        execution_time_ms=execution_ms
    )
