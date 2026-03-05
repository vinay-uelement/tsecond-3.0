import { buildApiUrl, getTenantId, getTenantSlug } from "../utils/runtimeEnv";

const getTenantContext = () => {
  const slug = (getTenantSlug() || "").trim();
  if (slug) {
    return { slug, tenantId: "" };
  }

  const tenantId = (getTenantId() || "").trim();
  return { slug: "", tenantId };
};

const buildHeaders = ({ slug, tenantId }) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (slug) {
    headers["X-Tenant-Slug"] = slug;
  } else if (tenantId) {
    headers["X-Tenant-Id"] = tenantId;
  }

  return headers;
};

/**
 * Fetch active solution highlights from the API
 * @returns {Promise<Array>} Array of active solution highlights
 */
export async function getActiveSolutionHighlights() {
  try {
    const tenantContext = getTenantContext();
    const params = new URLSearchParams();
    if (tenantContext.slug) {
      params.set("slug", tenantContext.slug);
    } else if (tenantContext.tenantId) {
      params.set("tenant_id", tenantContext.tenantId);
    }
    const query = params.toString();
    const url = buildApiUrl(
      `/solution-highlights/active${query ? `?${query}` : ""}`,
    );

    const response = await fetch(url, {
      method: "GET",
      headers: buildHeaders(tenantContext),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Request failed for ${url} with status ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ Solution highlights loaded from API:", data.length);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("❌ Error fetching solution highlights:", error);
    return []; // Return empty array on error
  }
}

export const solutionHighlightService = {
  getActiveSolutionHighlights,
};
