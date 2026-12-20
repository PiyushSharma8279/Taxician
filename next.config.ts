import type { NextConfig } from "next";
import blog from "./src/lib/content/blog.json";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Keep the previous website's URLs (and the earlier slugs) working.
  async redirects() {
    const moved: [string, string][] = [
      ["/seo-services", "/services/seo-agentur"],
      ["/social-media-services", "/services/social-media-agentur"],
      ["/ppc-marketing", "/services/google-ads-agentur"],
      ["/web-design", "/services/webentwicklung-agentur"],
      ["/content-writing", "/services/content-writing"],
      ["/ueber-uns", "/about"],
      ["/about-us", "/about"],
      ["/kontakt", "/contact"],
      ["/contact-us", "/contact"],
      ["/terms-conditions", "/terms"],
      ["/thank-you", "/contact"],
      // The pricing page was removed.
      ["/pricing", "/contact"],
      ["/en/pricing", "/en/contact"],
      ["/services/seo", "/services/seo-agentur"],
      ["/services/social-media", "/services/social-media-agentur"],
      ["/services/ppc", "/services/google-ads-agentur"],
      ["/services/web-development", "/services/webentwicklung-agentur"],
      ["/services/app-development", "/services/app-entwicklung-agentur"],
      ["/services/link-building", "/services/linkaufbau"],
      ["/services/local-seo", "/services/google-business-profile-optimierung"],
      ...blog.map((p): [string, string] => [`/${p.slug}`, `/blog/${p.slug}`]),
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  experimental: {
    // 404 page for URLs that match no route (the root layout lives in app/[lang]).
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
