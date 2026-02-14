const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG || "admin-1765795496951"; // ✅ Use slug, not ID

/**
 * Fetch active testimonials from the API
 * @returns {Promise<Array>} Array of active testimonials
 */
export async function getActiveTestimonials() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/testimonials/active`, // ✅ No query params needed
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Tenant-Slug": TENANT_SLUG, // ✅ Use slug instead of ID
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch testimonials: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("✅ Testimonials loaded from API:", data.length);
    return data;
  } catch (error) {
    console.error("❌ Error fetching testimonials:", error);
    return [];
  }
}

export const testimonialService = {
  getActiveTestimonials,
};
