"""
Databricks Model Serving Client
Encapsulates secure HTTP communication with deployed Databricks Serving Endpoint.
Converts incoming RecommendationRequest into Databricks inference payloads,
handles authentication headers, timeouts, and normalizes the output.
"""
from typing import List, Dict, Any, Optional, Tuple
import logging
import httpx
from backend.app.config import settings
from backend.app.models.schemas import RecommendationItem

logger = logging.getLogger(__name__)

class DatabricksClient:
    def __init__(self):
        self.endpoint_url = settings.DATABRICKS_ENDPOINT_URL
        self.token = settings.DATABRICKS_TOKEN
        self.request_format = settings.DATABRICKS_REQUEST_FORMAT
        self.timeout = settings.DATABRICKS_TIMEOUT_SECONDS

    def is_configured(self) -> bool:
        """Returns True only if both endpoint URL and token are configured."""
        return bool(self.endpoint_url and self.token and self.endpoint_url.startswith("http"))

    def build_payload(self, items: List[str], top_n: int) -> Dict[str, Any]:
        """
        Builds the request payload based on the configured Databricks Serving format.
        Default: dataframe_split with columns ['items', 'top_n'].
        """
        items_str = ", ".join(items)
        
        if self.request_format == "dataframe_records":
            return {
                "dataframe_records": [
                    {"items": items_str, "top_n": top_n}
                ]
            }
        elif self.request_format == "inputs":
            return {
                "inputs": {
                    "items": [items_str],
                    "top_n": [top_n]
                }
            }
        else:
            # Default standard Databricks format
            return {
                "dataframe_split": {
                    "columns": ["items", "top_n"],
                    "data": [
                        [items_str, top_n]
                    ]
                }
            }

    def normalize_response(self, raw_data: Any, basket: List[str], top_n: int) -> List[RecommendationItem]:
        """
        Normalizes various potential Databricks Serving response schemas
        into unified RecommendationItem objects.
        """
        recs: List[RecommendationItem] = []
        basket_lower = set(x.strip().lower() for x in basket)
        seen_items = set()
        
        # Extract prediction list
        predictions = []
        if isinstance(raw_data, dict):
            if "predictions" in raw_data:
                predictions = raw_data["predictions"]
            elif "outputs" in raw_data:
                predictions = raw_data["outputs"]
            elif "data" in raw_data:
                predictions = raw_data["data"]
            else:
                predictions = [raw_data]
        elif isinstance(raw_data, list):
            predictions = raw_data

        for idx, item_data in enumerate(predictions, start=1):
            if not isinstance(item_data, dict):
                continue
                
            # Extract item name
            rec_item = (
                item_data.get("recommended_item") or 
                item_data.get("item") or 
                item_data.get("product") or 
                item_data.get("consequent") or ""
            ).strip().lower()

            if not rec_item or rec_item in basket_lower or rec_item in seen_items:
                continue

            seen_items.add(rec_item)
            if len(recs) >= top_n:
                break

            # Extract triggered_by
            raw_triggered = (
                item_data.get("triggered_by") or 
                item_data.get("triggeredBy") or 
                item_data.get("antecedent") or 
                item_data.get("antecedents") or []
            )
            if isinstance(raw_triggered, str):
                triggered_list = [x.strip() for x in raw_triggered.split(",") if x.strip()]
            elif isinstance(raw_triggered, list):
                triggered_list = [str(x).strip() for x in raw_triggered if str(x).strip()]
            else:
                triggered_list = list(basket)

            # Metrics
            support = float(item_data.get("support", 0.0) or 0.0)
            support_pct = float(item_data.get("support_percentage", item_data.get("support_pct", support * 100)) or 0.0)
            if support == 0.0 and support_pct > 0:
                support = support_pct / 100.0

            confidence = float(item_data.get("confidence", 0.0) or 0.0)
            confidence_pct = float(item_data.get("confidence_percentage", item_data.get("confidence_pct", confidence * 100)) or 0.0)
            if confidence == 0.0 and confidence_pct > 0:
                confidence = confidence_pct / 100.0

            lift = float(item_data.get("lift", 0.0) or 1.0)
            leverage = float(item_data["leverage"]) if "leverage" in item_data and item_data["leverage"] is not None else None
            conviction = float(item_data["conviction"]) if "conviction" in item_data and item_data["conviction"] is not None else None

            explanation = (
                f"Customers who bought {' + '.join(triggered_list)} frequently also bought {rec_item} "
                f"(Lift: {lift:.2f}x, Confidence: {confidence_pct:.1f}%)."
            )

            recs.append(RecommendationItem(
                rank=idx,
                item=rec_item,
                triggered_by=triggered_list,
                support=support,
                support_percentage=round(support_pct, 2),
                confidence=confidence,
                confidence_percentage=round(confidence_pct, 2),
                lift=round(lift, 2),
                leverage=round(leverage, 4) if leverage is not None else None,
                conviction=round(conviction, 2) if conviction is not None else None,
                explanation=explanation
            ))

        return recs

    async def get_recommendations(self, items: List[str], top_n: int) -> Tuple[List[RecommendationItem], str]:
        """
        Makes async HTTP POST call to Databricks Serving Endpoint.
        Returns (recommendations, source_identifier).
        """
        if not self.is_configured():
            raise RuntimeError("Databricks Serving Endpoint is not configured.")

        payload = self.build_payload(items, top_n)
        headers = {
            "Authorization": f"Bearer {self.token}",
            "Content-Type": "application/json"
        }

        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                response = await client.post(
                    self.endpoint_url,
                    json=payload,
                    headers=headers
                )
                response.raise_for_status()
                raw_json = response.json()
                normalized = self.normalize_response(raw_json, items, top_n)
                return normalized, "databricks"
            except httpx.TimeoutException as exc:
                logger.error("Databricks serving endpoint timed out.")
                raise TimeoutError("Databricks recommendation service request timed out.") from exc
            except httpx.HTTPStatusError as exc:
                # Mask token and return clean status error
                status_code = exc.response.status_code
                logger.error(f"Databricks serving endpoint HTTP error {status_code}.")
                raise RuntimeError(f"Databricks service returned status {status_code}.") from exc
            except Exception as exc:
                logger.error(f"Error communicating with Databricks: {str(exc)}")
                raise RuntimeError("Failed to obtain recommendations from Databricks service.") from exc

databricks_client = DatabricksClient()
