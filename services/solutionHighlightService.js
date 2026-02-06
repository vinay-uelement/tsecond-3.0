const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || "your-tenant-id";

/**
 * Fetch active solution highlights from the API
 * @returns {Promise<Array>} Array of active solution highlights
 */
export async function getActiveSolutionHighlights() {
  try {
    const response = await fetch(`${API_BASE_URL}/solution-highlights/active`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Tenant-Id": TENANT_ID,
      },
      cache: "no-store", // Always fetch fresh data
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch solution highlights: ${response.statusText}`,
      );
    }

    const data = await response.json();
    console.log("✅ Solution highlights loaded from API:", data.length);
    return data;
  } catch (error) {
    console.error("❌ Error fetching solution highlights:", error);
    return []; // Return empty array on error
  }
}

export const solutionHighlightService = {
  getActiveSolutionHighlights,
};
