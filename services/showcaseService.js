const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG || "admin-1765795496951";

export const showcaseService = {
  async getShowcaseSlides(section = null) {
    try {
      const url = section
        ? `${API_BASE_URL}/showcases/active?section=${section}`
        : `${API_BASE_URL}/showcases/active`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Tenant-Slug": TENANT_SLUG, // ✅ Use slug instead of ID
        },
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Showcase slides loaded from API:", data);

      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching showcase slides:", error);
      return [];
    }
  },
};
