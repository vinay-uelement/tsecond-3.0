const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || "your-tenant-id";

/**
 * Fetch active testimonials from the API
 * @returns {Promise<Array>} Array of active testimonials
 */
export async function getActiveTestimonials() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/testimonials?tenant_id=${TENANT_ID}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Tenant-Id": TENANT_ID,
        },
        cache: "no-store", // Always fetch fresh data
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
    return []; // Return empty array on error
  }
}

export const testimonialService = {
  getActiveTestimonials,
};
