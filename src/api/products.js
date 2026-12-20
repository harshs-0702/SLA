import { API_BASE_URL } from "./config";

export async function fetchProducts() {
  const url = `${API_BASE_URL}/products`;
  const method = "GET";

  try {
    const response = await fetch(url, { method });
    const data = await response.json().catch(() => ({}));

    console.log("[API]", {
      method,
      url,
      status: response.status,
      summary: {
        success: Boolean(data?.success),
        count: Array.isArray(data?.products) ? data.products.length : 0,
      },
    });

    if (!response.ok || data.success !== true) {
      throw new Error(data?.message || `Failed to fetch products (${response.status})`);
    }

    return Array.isArray(data.products) ? data.products : [];
  } catch (error) {
    console.error("[API Error]", { method, url, message: "Request failed" });
    throw error;
  }
}

export async function fetchProductByKey(productKey) {
  const url = `${API_BASE_URL}/products/${encodeURIComponent(productKey)}`;
  const method = "GET";

  try {
    const response = await fetch(url, { method });
    const data = await response.json().catch(() => ({}));

    console.log("[API]", {
      method,
      url,
      status: response.status,
      summary: {
        success: Boolean(data?.success),
        count: data?.product ? 1 : 0,
      },
    });

    if (!response.ok || data.success !== true || !data.product) {
      throw new Error(data?.message || `Product not found (${response.status})`);
    }

    return data.product;
  } catch (error) {
    console.error("[API Error]", { method, url, message: "Request failed" });
    throw error;
  }
}
