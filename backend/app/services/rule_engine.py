"""
Authentic FP-Growth Rule Engine Service
Provides in-memory indexing and fast querying across the 261 FP-Growth association rules
and the 169-product vocabulary.
"""
from typing import List, Dict, Set, Tuple, Optional, Any
import json
import logging
from pathlib import Path
import pandas as pd

from backend.app.config import settings
from backend.app.models.schemas import (
    RecommendationItem,
    ProductItem,
    ProductsCatalogResponse,
    ModelStatsResponse
)

logger = logging.getLogger(__name__)

class RuleEngine:
    def __init__(self, rules_csv_path: str, products_json_path: str):
        self.rules_csv_path = Path(rules_csv_path)
        self.products_json_path = Path(products_json_path)
        
        self.rules_df: pd.DataFrame = pd.DataFrame()
        self.parsed_rules: List[Dict[str, Any]] = []
        self.products_catalog: List[ProductItem] = []
        self.valid_product_names: Set[str] = set()
        self.categories: List[str] = []
        self.total_transactions: int = settings.TOTAL_TRANSACTIONS
        
        self._load_data()

    def _load_data(self) -> None:
        """Load and index the rules and product vocabulary."""
        # Load products catalog
        if not self.products_json_path.exists():
            raise FileNotFoundError(f"Products file not found at {self.products_json_path}")
        
        with open(self.products_json_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            self.total_transactions = data.get("total_transactions", settings.TOTAL_TRANSACTIONS)
            cats = set()
            for p in data.get("products", []):
                item = ProductItem(**p)
                self.products_catalog.append(item)
                self.valid_product_names.add(item.name.lower())
                cats.add(item.category)
            self.categories = sorted(list(cats))
        
        # Load rules CSV
        if not self.rules_csv_path.exists():
            raise FileNotFoundError(f"Rules CSV file not found at {self.rules_csv_path}")
            
        self.rules_df = pd.read_csv(self.rules_csv_path)
        
        # Parse rules into indexed sets for high-speed subset matching
        self.parsed_rules = []
        for _, row in self.rules_df.iterrows():
            ant_items = frozenset([x.strip().lower() for x in str(row["antecedents_text"]).split(",") if x.strip()])
            con_items = frozenset([x.strip().lower() for x in str(row["consequents_text"]).split(",") if x.strip()])
            
            support = float(row["support"])
            support_pct = float(row.get("support_percentage", round(support * 100, 2)))
            confidence = float(row["confidence"])
            confidence_pct = float(row.get("confidence_percentage", round(confidence * 100, 2)))
            lift = float(row["lift"])
            leverage = float(row.get("leverage", 0.0)) if "leverage" in row and pd.notna(row["leverage"]) else None
            conviction = float(row.get("conviction", 1.0)) if "conviction" in row and pd.notna(row["conviction"]) else None
            
            self.parsed_rules.append({
                "rule_id": int(row.get("rule_id", len(self.parsed_rules) + 1)),
                "antecedents": ant_items,
                "consequents": con_items,
                "antecedents_list": sorted(list(ant_items)),
                "consequents_list": sorted(list(con_items)),
                "support": support,
                "support_percentage": support_pct,
                "confidence": confidence,
                "confidence_percentage": confidence_pct,
                "lift": lift,
                "leverage": leverage,
                "conviction": conviction,
                "raw_rule": str(row.get("rule", f"{row['antecedents_text']} -> {row['consequents_text']}"))
            })
            
        logger.info(f"Loaded {len(self.parsed_rules)} rules and {len(self.valid_product_names)} products.")

    def validate_items(self, items: List[str]) -> Tuple[List[str], List[str]]:
        """
        Validates item names against the canonical 169-product vocabulary.
        Returns (valid_items, invalid_items).
        """
        valid: List[str] = []
        invalid: List[str] = []
        
        for item in items:
            normalized = item.strip().lower()
            if normalized in self.valid_product_names:
                # Store exact matching catalog casing
                catalog_item = next((p.name for p in self.products_catalog if p.name.lower() == normalized), normalized)
                if catalog_item not in valid:
                    valid.append(catalog_item)
            else:
                if item not in invalid:
                    invalid.append(item)
                    
        return valid, invalid

    def find_recommendations(self, basket: List[str], top_n: int = 8) -> List[RecommendationItem]:
        """
        Queries the authentic 261 FP-Growth rules using the user's basket.
        Matches any rule whose antecedent set is a subset of the basket.
        Filters out products already in the basket.
        Ranks by Lift (descending), then Confidence (descending), then Support (descending).
        """
        basket_set = set(x.strip().lower() for x in basket)
        candidate_map: Dict[str, Dict[str, Any]] = {}
        
        for r in self.parsed_rules:
            # Rule fires if all antecedents exist in user basket
            if r["antecedents"].issubset(basket_set):
                # Candidate recommended items: consequents NOT already in current basket
                unseen_consequents = r["consequents"] - basket_set
                for rec_item in unseen_consequents:
                    current_best = candidate_map.get(rec_item)
                    # Pick rule with higher lift (or higher confidence if lift is tied)
                    is_better = (
                        current_best is None or 
                        r["lift"] > current_best["lift"] or
                        (r["lift"] == current_best["lift"] and r["confidence"] > current_best["confidence"])
                    )
                    if is_better:
                        candidate_map[rec_item] = {
                            "item": rec_item,
                            "rule_id": r["rule_id"],
                            "triggered_by": r["antecedents_list"],
                            "support": r["support"],
                            "support_percentage": r["support_percentage"],
                            "confidence": r["confidence"],
                            "confidence_percentage": r["confidence_percentage"],
                            "lift": r["lift"],
                            "leverage": r["leverage"],
                            "conviction": r["conviction"],
                        }
        
        # Sort candidates
        sorted_candidates = sorted(
            candidate_map.values(),
            key=lambda x: (x["lift"], x["confidence"], x["support"]),
            reverse=True
        )[:top_n]
        
        # Format recommendations with rank and clear explanation
        recommendations: List[RecommendationItem] = []
        for idx, cand in enumerate(sorted_candidates, start=1):
            triggers_str = " + ".join(cand["triggered_by"])
            explanation = (
                f"Shoppers who had {triggers_str} in their basket were {cand['lift']:.2f}x more likely "
                f"to also purchase {cand['item']} (Confidence: {cand['confidence_percentage']:.1f}%, Support: {cand['support_percentage']:.2f}%)."
            )
            recommendations.append(RecommendationItem(
                rank=idx,
                item=cand["item"],
                triggered_by=cand["triggered_by"],
                support=cand["support"],
                support_percentage=cand["support_percentage"],
                confidence=cand["confidence"],
                confidence_percentage=cand["confidence_percentage"],
                lift=cand["lift"],
                leverage=cand["leverage"],
                conviction=cand["conviction"],
                explanation=explanation
            ))
            
        return recommendations

    def get_products_catalog(self) -> ProductsCatalogResponse:
        return ProductsCatalogResponse(
            total_products=len(self.products_catalog),
            total_transactions=self.total_transactions,
            categories=self.categories,
            products=self.products_catalog
        )

    def get_model_stats(self) -> ModelStatsResponse:
        # Benchmark comparisons
        benchmark_table = [
            {
                "metric": "Frequent Itemsets Found",
                "apriori": "1,001",
                "fp_growth": "1,001",
                "variance": "0.00% (Identical Quality)"
            },
            {
                "metric": "Final Association Rules",
                "apriori": "261",
                "fp_growth": "261",
                "variance": "0.00% (Identical Quality)"
            },
            {
                "metric": "Minimum Support Threshold",
                "apriori": "0.50% (0.005)",
                "fp_growth": "0.50% (0.005)",
                "variance": "Configured Baseline"
            },
            {
                "metric": "Minimum Confidence Threshold",
                "apriori": "30.00% (0.30)",
                "fp_growth": "30.00% (0.30)",
                "variance": "Configured Baseline"
            },
            {
                "metric": "Minimum Lift Threshold",
                "apriori": "2.00x",
                "fp_growth": "2.00x",
                "variance": "Configured Baseline"
            },
            {
                "metric": "Average Rule Support",
                "apriori": "0.8019%",
                "fp_growth": "0.8019%",
                "variance": "Exact Match"
            },
            {
                "metric": "Average Rule Confidence",
                "apriori": "45.46%",
                "fp_growth": "45.46%",
                "variance": "Exact Match"
            },
            {
                "metric": "Average Rule Lift",
                "apriori": "2.57x",
                "fp_growth": "2.57x",
                "variance": "Exact Match"
            },
            {
                "metric": "Computational Strategy",
                "apriori": "Breadth-first candidate generation & repeated dataset scans",
                "fp_growth": "Divide-and-conquer compressed FP-Tree with zero candidate generation",
                "variance": "FP-Growth requires significantly fewer database passes"
            }
        ]
        
        return ModelStatsResponse(
            total_transactions=self.total_transactions,
            total_products=len(self.products_catalog),
            frequent_itemsets=settings.FREQUENT_ITEMSETS,
            total_rules=len(self.parsed_rules),
            algorithm="FP-Growth (Frequent Pattern Growth)",
            min_support=settings.MIN_SUPPORT,
            min_support_pct=round(settings.MIN_SUPPORT * 100, 2),
            min_confidence=settings.MIN_CONFIDENCE,
            min_confidence_pct=round(settings.MIN_CONFIDENCE * 100, 2),
            min_lift=settings.MIN_LIFT,
            algorithm_selection_rationale="On this dataset, FP-Growth achieved equivalent final rule results with lower execution time, making it the preferred implementation for deployment.",
            apriori_vs_fpgrowth=benchmark_table
        )

# Global singleton
rule_engine = RuleEngine(
    rules_csv_path=settings.RULES_CSV_PATH,
    products_json_path=settings.PRODUCTS_JSON_PATH
)
