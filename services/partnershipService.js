import { buildApiUrl, getTenantId, getTenantSlug } from "../utils/runtimeEnv";

const getTenantContext = (tenantIdOverride = "") => {
  const slug = (getTenantSlug() || "").trim();
  if (slug) {
    return { slug, tenantId: "" };
  }

  const tenantId = (tenantIdOverride || getTenantId() || "").trim();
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

const buildPartnershipUrl = (tenantContext) => {
  const params = new URLSearchParams();
  if (tenantContext.slug) {
    params.set("slug", tenantContext.slug);
  } else if (tenantContext.tenantId) {
    params.set("tenant_id", tenantContext.tenantId);
  }
  const query = params.toString();
  return buildApiUrl(`/partnerships/active${query ? `?${query}` : ""}`);
};

export const partnershipService = {
  async getActivePartnerships() {
    try {
      const tenantContext = getTenantContext();
      const url = buildPartnershipUrl(tenantContext);

      const response = await fetch(url, {
        method: "GET",
        headers: buildHeaders(tenantContext),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        throw new Error(
          `Request failed for ${url} with status ${response.status}`,
        );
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
      const tenantContext = getTenantContext(tenantId);
      const url = buildPartnershipUrl(tenantContext);
      const response = await fetch(url, {
        method: "GET",
        headers: buildHeaders(tenantContext),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        throw new Error(
          `Request failed for ${url} with status ${response.status}`,
        );
      }

      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching all partnerships:", error);
      return [];
    }
  },
};
