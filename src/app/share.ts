import type { Metadata } from "next";

// Keep the canonical URLs independent of request headers, preview hosts and query strings.
const origin = "https://suno-api-wine-chi.vercel.app";
const image = {
  url: origin + "/suno-banner.png",
  type: "image/png",
  width: 1588,
  height: 740,
  alt: "Suno AI API — unofficial open-source project",
};

export function shareMetadata(path: "/" | "/docs", title: string, description: string): Metadata {
  const url = origin + path;
  return {
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Suno API (unofficial)",
      locale: "en_US",
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
