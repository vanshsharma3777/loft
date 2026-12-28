import type { Metadata } from "next";

const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const authUrl = process.env.BETTER_AUTH_URL;
export const site = new URL(process.env.SITE_URL ||
  (production && "https://" + production) ||
  (authUrl?.startsWith("https://") && authUrl) || "http://localhost:3000").origin;

export const headline = "LOFT — Learn, Observe, Feel, Try";
export const summary = "LOFT is an interactive programming lab. Predict what code will do, watch it run step by step, then change a line and see what happens.";
const image = {
  url: site + "/opengraph-image.png",
  width: 1200, height: 630,
  alt: "LOFT — Learn. Observe. Feel. Try. Predict what code will do. Watch it run step by step. Change a line and see what happens.",
};

export function publicPage(path: string, title: string, description: string): Metadata {
  return {
    title, description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: site + path },
    openGraph: {
      type: "website", siteName: "LOFT", locale: "en_US",
      title, description, url: site + path, images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
