const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG =
  process.env.NEXT_PUBLIC_TENANT_SLUG || "admin-1765795496951";

const HEADERS = {
  "Content-Type": "application/json",
  "X-Tenant-Slug": TENANT_SLUG,
};

export async function getAllActiveIndustries() {
  const res = await fetch(`${API_BASE_URL}/industries/active`, {
    headers: HEADERS,
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch industries: ${res.statusText}`);
  return res.json();
}

export async function getIndustryBySlug(slug) {
  const res = await fetch(`${API_BASE_URL}/industries/active/${slug}`, {
    headers: HEADERS,
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Industry not found: ${res.statusText}`);
  return res.json();
}

export const industryService = {
  getAllActiveIndustries,
  getIndustryBySlug,
};
