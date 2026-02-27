const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG =
  process.env.NEXT_PUBLIC_TENANT_SLUG || "admin-1765795496951";

export async function getActiveTheme() {
  try {
    const res = await fetch(`${API_BASE_URL}/themes/active`, {
      headers: { "X-Tenant-Slug": TENANT_SLUG },
      next: { revalidate: 60 }, // cache 60s, background revalidation
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null; // never breaks the page if API is down
  }
}
