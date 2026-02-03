const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const partnershipService = {
  async getActivePartnerships(tenantId) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/partnerships?tenant_id=${tenantId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-Tenant-Id": tenantId,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Partnerships loaded from API:", data);

      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching partnerships:", error);
      return [];
    }
  },

  async getAllPartnerships(tenantId) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/partnerships?tenant_id=${tenantId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-Tenant-Id": tenantId,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching all partnerships:", error);
      return [];
    }
  },
};
