# BasketIQ — Intelligent FP-Growth Grocery Recommendation System

> **A production-quality Market Basket Analysis application & Machine Learning project showcase powered by FP-Growth association rules and secure Databricks Serving Endpoint integration.**

---

## 1. Project Context & Dataset

- **Dataset**: Groceries transaction history (9,835 customer baskets, 32 item columns, 169 unique products).
- **Frequent Itemsets**: 1,001 frequent itemsets mined using Frequent Pattern Growth (FP-Growth).
- **Final Deployed Rules**: 261 statistically significant association rules.
- **Model Thresholds**:
  - **Minimum Support**: 0.005 (0.50%) — ensuring every pattern occurs in at least 50 transactions.
  - **Minimum Confidence**: 0.30 (30.0%) — ensuring high conditional probability when antecedents occur.
  - **Minimum Lift**: 2.00x — ensuring co-occurrence is at least double random chance.
- **Algorithm Selection Rationale**:
  *"On this dataset, FP-Growth achieved equivalent final rule results with lower execution time, making it the preferred implementation for deployment."*

---

## 2. Architecture & Security

```
Browser Client (React + TypeScript + Tailwind)
        │
        ▼ (POST /api/recommendations)
FastAPI Backend (Port 8000)
        │
        ├── [Validation]: Pydantic schema check, canonical 169-vocabulary verify, top_n (3-20)
        │
        ├── [Router / Adapter]:
        │       ├─ If DATABRICKS_ENDPOINT_URL configured:
        │       │      └── POST Databricks Serving Endpoint (Bearer Token, 10s timeout)
        │       │
        │       └─ Else (Standby / Local Development Mode):
        │              └── Query Authentic 261 FP-Growth Rules Engine
        │
        ▼ [Response Normalization]:
Unified JSON Response (item, triggeredBy, support, confidence, lift, rank, explanation)
        │
        ▼
Client UI: Real-time Cards, Metric Badges, Expandable Rule Explanations
```

### Zero Credential Exposure
- `DATABRICKS_TOKEN` and `DATABRICKS_ENDPOINT_URL` reside **exclusively in the backend environment** (`.env`).
- Tokens and backend secrets are **never sent to client JavaScript**, browser local storage, or network payloads.
- `.env` is excluded in `.gitignore`. A clean template is provided in `.env.example`.

---

## 3. Directory Structure

```
├── backend/
│   ├── app/
│   │   ├── config.py                 # Centralized settings & dotenv loader
│   │   ├── main.py                   # FastAPI initialization & CORS
│   │   ├── models/
│   │   │   └── schemas.py            # Pydantic request/response schemas
│   │   ├── routes/
│   │   │   ├── recommendations.py    # POST /api/recommendations router
│   │   │   └── meta.py               # GET /api/health, /api/products, /api/stats
│   │   └── services/
│   │       ├── databricks_client.py  # Databricks Serving HTTP client
│   │       └── rule_engine.py        # 261 FP-Growth rule index & inference
│   ├── requirements.txt
│   └── test_backend.py              # Automated test suite
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx            # Header with live engine status
│   │   │   ├── Hero.tsx              # Headline, stats & CTA
│   │   │   ├── GroceryNetworkVisualizer.tsx # Interactive FP-Tree node visualizer
│   │   │   ├── HowItWorks.tsx        # 5-stage algorithm pipeline
│   │   │   ├── ModelInsights.tsx     # Thresholds, ADR & project facts
│   │   │   ├── ComparisonTable.tsx   # Apriori vs FP-Growth benchmarks
│   │   │   ├── MetricExplainer.tsx   # Support, Confidence & Lift guide
│   │   │   ├── ArchitecturePipeline.tsx # 9-step MLOps architecture
│   │   │   ├── Footer.tsx            # Branding & author links
│   │   │   └── Recommender/
│   │   │       ├── RecommenderSection.tsx # Master controller
│   │   │       ├── ProductSearch.tsx      # Fuzzy search, autocomplete & category pills
│   │   │       ├── BasketView.tsx         # Active basket & benchmark presets
│   │   │       ├── RecommendationControls.tsx # Top-N selector & trigger
│   │   │       ├── RecommendationCard.tsx     # Metric badges & expandable explainers
│   │   │       └── EmptyState.tsx             # Unmatched basket guidance
│   │   ├── services/
│   │   │   └── api.ts                # API client with timeout handling
│   │   ├── types/
│   │   │   └── index.ts              # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── data/
│   ├── fp_growth_261_rules_complete.csv # Authentic 261 rules dataset
│   ├── groceries_dataset.csv            # 9,835 raw transactions
│   └── products.json                    # 169 normalized products with aisles
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 4. Setup & Running Locally

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### Backend Setup
1. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
2. Copy environment file:
   ```bash
   copy .env.example .env
   ```
3. Run backend tests to verify 100% test coverage:
   ```bash
   python backend/test_backend.py
   ```
4. Start the FastAPI server:
   ```bash
   python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
   ```
   API Docs available at: http://127.0.0.1:8000/docs

### Frontend Setup
1. Open a new terminal and navigate to `frontend/`:
   ```bash
   cd frontend
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Website will open at: http://localhost:5173

---

## 5. Connecting to Deployed Databricks Model Serving

When ready to connect to your deployed Databricks Serving Endpoint, simply update `.env`:

```env
DATABRICKS_ENDPOINT_URL=https://<workspace-id>.cloud.databricks.com/serving-endpoints/<endpoint-name>/invocations
DATABRICKS_TOKEN=dapi...
DATABRICKS_REQUEST_FORMAT=dataframe_split
DATABRICKS_TIMEOUT_SECONDS=10.0
```

### Supported Databricks Payload Formats
The backend client automatically formats payloads according to `DATABRICKS_REQUEST_FORMAT`:
- `dataframe_split` (Default):
  ```json
  {
    "dataframe_split": {
      "columns": ["items", "top_n"],
      "data": [["whole milk, yogurt", 8]]
    }
  }
  ```
- `dataframe_records`:
  ```json
  {
    "dataframe_records": [{"items": "whole milk, yogurt", "top_n": 8}]
  }
  ```
- `inputs`:
  ```json
  {
    "inputs": {"items": ["whole milk, yogurt"], "top_n": [8]}
  }
  ```

---

## 6. API Reference

### 1. `POST /api/recommendations`
Finds association rules matching current basket.

### 2. `GET /api/health`
Returns service status, Databricks connection state, rules count, and product count.

### 3. `GET /api/products`
Returns all 169 products categorized across aisles with frequency metrics.

### 4. `GET /api/stats`
Returns project facts, thresholds, and the side-by-side Apriori vs FP-Growth benchmark matrix.

---

## 7. Developer Credit

Built as a Machine Learning & Data Mining project by **Mohit Sharma**.
