"""
BasketIQ Pydantic Schemas
"""
from typing import List, Optional
from pydantic import BaseModel, Field, field_validator

class RecommendationRequest(BaseModel):
    items: List[str] = Field(
        ...,
        min_length=1,
        description="List of grocery item names in the current basket"
    )
    top_n: int = Field(
        default=8,
        ge=3,
        le=20,
        description="Number of recommendations to return (3 - 20)"
    )

    @field_validator("items")
    @classmethod
    def clean_and_validate_items(cls, v: List[str]) -> List[str]:
        if not v:
            raise ValueError("Basket cannot be empty. Select at least 1 item.")
        
        cleaned: List[str] = []
        for item in v:
            if not isinstance(item, str):
                continue
            s = item.strip()
            if s and s not in cleaned:
                cleaned.append(s)
                
        if not cleaned:
            raise ValueError("Basket contains no valid item names.")
        return cleaned

class RecommendationItem(BaseModel):
    rank: int
    item: str
    triggered_by: List[str] = Field(..., serialization_alias="triggeredBy")
    support: float
    support_percentage: float
    confidence: float
    confidence_percentage: float
    lift: float
    leverage: Optional[float] = None
    conviction: Optional[float] = None
    explanation: str

    model_config = {
        "populate_by_name": True
    }

class RecommendationResponse(BaseModel):
    recommendations: List[RecommendationItem]
    count: int
    basket: List[str]
    source: str = Field(description="'databricks' or 'local_fp_growth_engine'")
    execution_time_ms: float

class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    databricks_configured: bool
    databricks_status: str
    rules_loaded: int
    products_count: int

class ProductItem(BaseModel):
    id: str
    name: str
    category: str
    count: int
    frequency_pct: float
    in_rules: bool
    is_antecedent: bool
    is_consequent: bool

class ProductsCatalogResponse(BaseModel):
    total_products: int
    total_transactions: int
    categories: List[str]
    products: List[ProductItem]

class ModelStatsResponse(BaseModel):
    total_transactions: int
    total_products: int
    frequent_itemsets: int
    total_rules: int
    algorithm: str
    min_support: float
    min_support_pct: float
    min_confidence: float
    min_confidence_pct: float
    min_lift: float
    algorithm_selection_rationale: str
    apriori_vs_fpgrowth: List[dict]
