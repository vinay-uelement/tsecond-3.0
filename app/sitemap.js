import { readdirSync, statSync } from "fs";
import { join, resolve } from "path";

/**
 * Recursively read the app directory and collect all route paths.
 */
function getRoutes(dir, base = "") {
  let routes = [];

  const entries = readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    const relPath = join(base, entry.name);

    // Skip API routes
    if (entry.name === "api") continue;

    if (entry.isDirectory()) {
      routes = routes.concat(getRoutes(fullPath, relPath));
    } else if (
      entry.name === "page.js" ||
      entry.name === "page.jsx" ||
      entry.name === "page.tsx"
    ) {
      let route = "/" + base.replace(/\\/g, "/");

      // Remove route groups like (marketing)
      route = route.replace(/\(.*?\)\//g, "");

      // Root path correction
      if (route === "/page.js" || route === "/page.jsx" || route === "/page.tsx")
        route = "/";

      // Remove filename from path (keep only folder path)
      route = route.replace(/\/page(\.[jt]sx?)?$/, "");

      routes.push(route);
    }
  }

  return routes;
}

/**
 * Next.js sitemap API
 */
export default async function sitemap() {
  const BASE_URL =
    process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://tsecond.ai";

  const appDir = resolve("app");
  const routes = getRoutes(appDir);

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
