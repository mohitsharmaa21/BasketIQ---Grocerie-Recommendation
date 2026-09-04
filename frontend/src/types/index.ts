export interface ProductItem {
  id: string;
  name: string;
  category: string;
  count: number;
  frequency_pct: number;
  in_rules: boolean;
  is_antecedent: boolean;
  is_consequent: boolean;
}

export interface ProductsCatalogResponse {
  total_products: number;
  total_transactions: number;
  categories: string[];
  products: ProductItem[];
}

export interface RecommendationItem {
  rank: number;
  item: string;
  triggeredBy: string[];
  support: number;
  support_percentage: number;
  confidence: number;
  confidence_percentage: number;
  lift: number;
  leverage?: number | null;
  conviction?: number | null;
  explanation: string;
}

export interface RecommendationResponse {
  recommendations: RecommendationItem[];
  count: number;
  basket: string[];
  source: string;
  execution_time_ms: number;
}

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  databricks_configured: boolean;
  databricks_status: string;
  rules_loaded: number;
  products_count: number;
}

export interface BenchmarkRow {
  metric: string;
  apriori: string;
  fp_growth: string;
  variance: string;
}

export interface ModelStatsResponse {
  total_transactions: number;
  total_products: number;
  frequent_itemsets: number;
  total_rules: number;
  algorithm: string;
  min_support: number;
  min_support_pct: number;
  min_confidence: number;
  min_confidence_pct: number;
  min_lift: number;
  algorithm_selection_rationale: string;
  apriori_vs_fpgrowth: BenchmarkRow[];
}
