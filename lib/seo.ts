import type { Metadata } from "next";

export const siteUrl = "https://doubledigitstrategies.com";

export function createPageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Double Digit Strategies",
      locale: "nl_NL",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
