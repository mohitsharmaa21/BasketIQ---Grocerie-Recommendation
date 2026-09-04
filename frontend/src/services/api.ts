import {
  HealthResponse,
  ProductsCatalogResponse,
  ModelStatsResponse,
  RecommendationResponse,
} from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 15000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(id);
  }
}

export const apiService = {
  async getHealth(): Promise<HealthResponse> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/health`, { method: 'GET' }, 5000);
      if (!res.ok) {
        throw new Error(`Health check returned status ${res.status}`);
      }
      return await res.json();
    } catch (err: any) {
      if (err.name === 'AbortError') {
        throw new Error('Health check request timed out.');
      }
      throw err;
    }
  },

  async getProducts(): Promise<ProductsCatalogResponse> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/products`, { method: 'GET' }, 8000);
      if (!res.ok) {
        throw new Error(`Failed to load product catalog (HTTP ${res.status})`);
      }
      return await res.json();
    } catch (err: any) {
      if (err.name === 'AbortError') {
        throw new Error('Product catalog request timed out.');
      }
      throw err;
    }
  },

  async getModelStats(): Promise<ModelStatsResponse> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/stats`, { method: 'GET' }, 8000);
      if (!res.ok) {
        throw new Error(`Failed to load model stats (HTTP ${res.status})`);
      }
      return await res.json();
    } catch (err: any) {
      if (err.name === 'AbortError') {
        throw new Error('Model statistics request timed out.');
      }
      throw err;
    }
  },

  async getRecommendations(items: string[], topN: number = 8): Promise<RecommendationResponse> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/recommendations`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items,
            top_n: topN,
          }),
        },
        18000
      );

      if (!res.ok) {
        let errorMsg = `Recommendation request failed (HTTP ${res.status})`;
        try {
          const errData = await res.json();
          if (errData.detail) {
            errorMsg = errData.detail;
          }
        } catch {
          // fallback to status text
        }
        throw new Error(errorMsg);
      }

      return await res.json();
    } catch (err: any) {
      if (err.name === 'AbortError') {
        throw new Error('The recommendation request timed out. Please try again or check connection.');
      }
      throw err;
    }
  },
};
