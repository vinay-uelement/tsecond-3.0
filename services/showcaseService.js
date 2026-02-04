const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const showcaseService = {
  async getShowcaseSlides(tenantId, section = null) {
    try {
      const url = section
        ? `${API_BASE_URL}/showcases?tenant_id=${tenantId}&section=${section}`
        : `${API_BASE_URL}/showcases?tenant_id=${tenantId}`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Tenant-Id": tenantId,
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
