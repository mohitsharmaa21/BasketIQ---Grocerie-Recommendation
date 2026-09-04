import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "operational"
    print("[PASS] GET /")

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["rules_loaded"] == 261
    assert data["products_count"] == 169
    print(f"[PASS] GET /api/health: {data['rules_loaded']} rules, {data['products_count']} products")

def test_products_catalog():
    response = client.get("/api/products")
    assert response.status_code == 200
    data = response.json()
    assert data["total_products"] == 169
    assert len(data["categories"]) >= 5
    names = [p["name"] for p in data["products"]]
    assert "whole milk" in names
    assert "other vegetables" in names
    assert "rolls/buns" in names
    print(f"[PASS] GET /api/products: 169 products categorized across {len(data['categories'])} categories")

def test_model_stats():
    response = client.get("/api/stats")
    assert response.status_code == 200
    data = response.json()
    assert data["total_transactions"] == 9835
    assert data["total_products"] == 169
    assert data["frequent_itemsets"] == 1001
    assert data["total_rules"] == 261
    assert len(data["apriori_vs_fpgrowth"]) >= 5
    print("[PASS] GET /api/stats: Verified project facts and benchmark data")

def test_recommendation_whole_milk_yogurt():
    response = client.post("/api/recommendations", json={
        "items": ["whole milk", "yogurt"],
        "top_n": 5
    })
    assert response.status_code == 200
    data = response.json()
    assert data["count"] >= 1
    top_rec = data["recommendations"][0]
    assert top_rec["item"] == "other vegetables"
    assert top_rec["lift"] > 2.0
    print(f"[PASS] POST /api/recommendations (whole milk, yogurt) -> {top_rec['item']} (Lift: {top_rec['lift']}x, Conf: {top_rec['confidence_percentage']}%)")

def test_recommendation_pip_fruit_root_veg():
    response = client.post("/api/recommendations", json={
        "items": ["pip fruit", "root vegetables"],
        "top_n": 8
    })
    assert response.status_code == 200
    data = response.json()
    items = [r["item"] for r in data["recommendations"]]
    assert "other vegetables" in items
    assert "whole milk" in items
    print(f"[PASS] POST /api/recommendations (pip fruit, root veg) -> {items[:4]}")

def test_empty_results_basket():
    response = client.post("/api/recommendations", json={
        "items": ["flower soil/fertilizer"],
        "top_n": 5
    })
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 0
    print("[PASS] POST /api/recommendations (uncommon basket) -> 0 recommendations handled cleanly")

def test_invalid_product():
    response = client.post("/api/recommendations", json={
        "items": ["invalid_gadget_123"],
        "top_n": 5
    })
    assert response.status_code == 400
    assert "Unrecognized product" in response.json()["detail"]
    print("[PASS] POST /api/recommendations (invalid product) -> 400 Bad Request with friendly detail")

def test_empty_basket():
    response = client.post("/api/recommendations", json={
        "items": [],
        "top_n": 5
    })
    assert response.status_code in (400, 422)
    print("[PASS] POST /api/recommendations (empty basket) -> Rejected cleanly")

def test_invalid_top_n():
    response = client.post("/api/recommendations", json={
        "items": ["whole milk"],
        "top_n": 50
    })
    assert response.status_code == 422
    print("[PASS] POST /api/recommendations (top_n > 20) -> 422 Unprocessable Entity")

if __name__ == "__main__":
    test_root()
    test_health()
    test_products_catalog()
    test_model_stats()
    test_recommendation_whole_milk_yogurt()
    test_recommendation_pip_fruit_root_veg()
    test_empty_results_basket()
    test_invalid_product()
    test_empty_basket()
    test_invalid_top_n()
    print("\n[SUCCESS] ALL 10 BACKEND TESTS PASSED SUCCESSFULLY!")
