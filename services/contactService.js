const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG =
  process.env.NEXT_PUBLIC_TENANT_SLUG || "admin-1765795496951";

export async function submitContact(formData) {
  const res = await fetch(`${API_BASE_URL}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-Slug": TENANT_SLUG,
    },
    body: JSON.stringify({
      firstName: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      message: formData.message,
      extra_field: {
        // ✅ frontend decides what goes here
        product: formData.product || "",
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Submission failed: ${res.status}`);
  }

  return res.json();
}

export const contactService = { submitContact };
