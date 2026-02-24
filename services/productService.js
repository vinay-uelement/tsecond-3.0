const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG =
  process.env.NEXT_PUBLIC_TENANT_SLUG || "admin-1765795496951";

/**
 * Fetch active products from the API
 * @returns {Promise<Array>} Array of active products
 */
export async function getActiveProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/products/active`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Tenant-Slug": TENANT_SLUG,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("✅ Products loaded from API:", data.length);
    return data;
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return [];
  }
}

export async function getProductById(id) {
  console.log("iddddddd", id);
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-Slug": TENANT_SLUG,
    },
    cache: "no-store",
  });
  if (!response.ok)
    throw new Error(`Product not found: ${response.statusText}`);
  return response.json();
}

export const productService = {
  getActiveProducts,
  getProductById,
};
