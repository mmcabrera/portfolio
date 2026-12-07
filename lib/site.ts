const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// SITE_URL is set by the GitHub Pages workflow.
export const siteUrl = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
