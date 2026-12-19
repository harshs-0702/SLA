const API_BASE_URL = "http://localhost:5056/api";

export async function fetchCategoryProducts(categoryName) {
  const hasSpecificCategory =
    typeof categoryName === "string" &&
    categoryName.trim() !== "" &&
    categoryName.trim().toLowerCase() !== "all";

  const url = hasSpecificCategory
    ? `${API_BASE_URL}/products?category=${encodeURIComponent(categoryName.trim())}`
    : `${API_BASE_URL}/products`;
  const method = "GET";

  try {
    const response = await fetch(url, { method });
    const data = await response.json().catch(() => ({}));

    const allProducts = Array.isArray(data?.products) ? data.products : [];
    const products = hasSpecificCategory
      ? allProducts
      : allProducts.filter((p) => p.sourceCatalog === "category");

    console.log("[API]", {
      method,
      url,
      status: response.status,
      summary: {
        success: Boolean(data?.success),
        count: products.length,
        category: hasSpecificCategory ? categoryName.trim() : "all",
      },
    });

    if (!response.ok || data.success !== true) {
      throw new Error(data?.message || `Failed to fetch category products (${response.status})`);
    }

    return products;
  } catch (err) {
    console.error("[API Error]", { method, url, message: err.message });
    throw err;
  }
}
