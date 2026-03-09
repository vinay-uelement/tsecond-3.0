const getRuntimeEnv = () =>
  typeof window !== "undefined" && window.__ENV__ ? window.__ENV__ : {};

const getBuildEnv = () =>
  typeof process !== "undefined" && process.env ? process.env : {};

const readEnv = (key, fallback = "") => {
  const runtimeValue = getRuntimeEnv()?.[key];
  if (runtimeValue !== undefined && runtimeValue !== "") {
    return runtimeValue;
  }

  const buildValue = getBuildEnv()?.[key];
  if (buildValue !== undefined && buildValue !== "") {
    return buildValue;
  }

  return fallback;
};

const trimTrailingSlash = (value = "") =>
  typeof value === "string" ? value.replace(/\/+$/, "") : "";

const withLeadingSlash = (value = "") =>
  typeof value === "string" && value.startsWith("/") ? value : `/${value}`;

const COUNTRY_LABELS = {
  US: "USA",
  IN: "India",
  GB: "UK",
};

export const getCareersApiBaseUrl = () =>
  trimTrailingSlash(
    readEnv(
      "NEXT_PUBLIC_API_URL",
      readEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:8000/api/v1"),
    ),
  );

export const getCareerApplicationsApiBaseUrl = () => {
  const explicit = trimTrailingSlash(
    readEnv("NEXT_PUBLIC_CAREER_APPLICATIONS_API_URL", ""),
  );
  if (explicit) return explicit;

  return getCareersApiBaseUrl();
};

export const getTenantSlug = () => readEnv("NEXT_PUBLIC_TENANT_SLUG", "my-store");

const buildPublicCareersBaseUrl = () => {
  const base = getCareersApiBaseUrl();
  return `${base}${withLeadingSlash("public/careers")}`;
};

const normalizeList = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string") return [];

  return value
    .split(/\n|•|-/)
    .map((item) => item.trim())
    .filter(Boolean);
};

const ensureSummaryHtml = (value, fallback = "") => {
  const text = typeof value === "string" && value.trim() ? value.trim() : fallback;
  if (!text) return "";
  if (/<[a-z][\s\S]*>/i.test(text)) return text;
  return `<p>${text}</p>`;
};

const deriveLocation = (job) => {
  if (typeof job?.location === "string" && job.location.trim()) {
    return job.location.trim();
  }

  const city = typeof job?.city === "string" ? job.city.trim() : "";
  const state = typeof job?.state === "string" ? job.state.trim() : "";
  const country = typeof job?.country === "string" ? job.country.trim() : "";
  const parts = [city, state, country].filter(Boolean);
  return parts.join(", ");
};

const firstString = (...values) =>
  values.find((value) => typeof value === "string" && value.trim()) || "";

const firstValue = (...values) => values.find((value) => value !== undefined && value !== null);

const toCareer = (job, index = 0) => {
  const rawId = firstValue(
    job?.id,
    job?.career_id,
    job?.job_id,
    job?.uuid,
    job?._id,
    job?.slug,
  );
  const id = String(rawId ?? `career-${index}`);

  const title = firstString(job?.title, job?.job_title, job?.position, job?.name) || "Untitled Role";
  const summaryRaw = firstString(job?.summary, job?.description, job?.overview);
  const responsibilities = normalizeList(
    firstValue(job?.responsibilities, job?.key_responsibilities, job?.duties),
  );
  const requiredSkills = normalizeList(
    firstValue(job?.required_skills, job?.requiredSkills, job?.qualifications),
  );
  const preferredSkills = normalizeList(
    firstValue(job?.preferred_skills, job?.preferredSkills),
  );
  const whyJoin = normalizeList(firstValue(job?.why_join, job?.benefits, job?.perks));

  const rawCountry = firstString(job?.country, job?.country_code, job?.countryCode);
  const country =
    rawCountry.length === 2
      ? COUNTRY_LABELS[rawCountry.toUpperCase()] || rawCountry.toUpperCase()
      : rawCountry;

  return {
    id,
    title,
    location: deriveLocation(job) || "Location not specified",
    country,
    jobType:
      firstString(job?.job_type, job?.jobType, job?.employment_type, job?.type) ||
      "Full Time",
    Department: firstString(job?.department, job?.team, job?.function) || "General",
    sitting:
      firstString(job?.work_type, job?.workType, job?.work_mode, job?.workMode) ||
      "Office",
    reporting: firstString(job?.reporting_to, job?.reporting, job?.manager),
    summary: ensureSummaryHtml(summaryRaw, `${title} at Tsecond.`),
    description: firstString(job?.description, summaryRaw, title),
    responsibilities,
    requiredSkills,
    preferredSkills,
    whyJoin,
    datePosted: firstString(job?.date_posted, job?.datePosted, job?.created_at),
    raw: job,
  };
};

const extractRows = (payload) =>
  Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.items)
        ? payload.items
        : Array.isArray(payload?.results)
          ? payload.results
          : Array.isArray(payload?.careers)
            ? payload.careers
            : [];

const toCareers = (payload) => {
  const rows = extractRows(payload);

  return rows.map((row, index) => toCareer(row, index));
};

const fetchJson = async (url, { signal } = {}) => {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return response.json();
};

export const fetchPublicCareers = async ({ signal } = {}) => {
  const slug = getTenantSlug();
  const url = `${buildPublicCareersBaseUrl()}?slug=${encodeURIComponent(slug)}`;
  const payload = await fetchJson(url, { signal });
  return toCareers(payload);
};

export const fetchPublicCareerById = async (careerId, { signal } = {}) => {
  if (!careerId) return null;

  const slug = getTenantSlug();
  const encodedId = encodeURIComponent(String(careerId));
  const byIdUrl = `${buildPublicCareersBaseUrl()}/${encodedId}?slug=${encodeURIComponent(slug)}`;

  try {
    const payload = await fetchJson(byIdUrl, { signal });
    const listPayload = extractRows(payload);
    if (listPayload.length > 0) {
      return toCareer(listPayload[0], 0);
    }

    const item = payload?.data && !Array.isArray(payload.data) ? payload.data : payload;
    if (item && typeof item === "object") {
      return toCareer(item, 0);
    }
  } catch (error) {
    // Fallback to list endpoint when /:id is unavailable.
  }

  const jobs = await fetchPublicCareers({ signal });
  return jobs.find((job) => String(job.id) === String(careerId)) || null;
};

export const buildCareerApplicationUrl = (careerId) => {
  const slug = getTenantSlug();
  const encodedId = encodeURIComponent(String(careerId));
  const applicationsBase = getCareerApplicationsApiBaseUrl();
  return `${applicationsBase}${withLeadingSlash(`public/careers/${encodedId}/applications`)}?slug=${encodeURIComponent(slug)}`;
};
