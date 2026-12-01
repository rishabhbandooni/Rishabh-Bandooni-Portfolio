/** The site's public address. NEXT_PUBLIC_SITE_URL can override it (for example a custom domain later). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rishabh-bandooni.vercel.app").replace(/\/$/, "");
