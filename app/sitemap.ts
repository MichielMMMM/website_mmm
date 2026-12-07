import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const publicPages: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/premie-collector-signaaldienst", changeFrequency: "weekly", priority: 0.9 },
  { path: "/hoe-het-werkt", changeFrequency: "monthly", priority: 0.8 },
  { path: "/onze-aanpak", changeFrequency: "monthly", priority: 0.8 },
  { path: "/inzichten/wat-zijn-opties", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/opties-schrijven", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/beleggen-in-opties", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/stabiel-rendement-beleggen", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/systematisch-beleggen", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/aanvullend-pensioen-beleggen", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/beheerd-beleggen-versus-zelf-beleggen", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/risicobeheer-bij-beleggen", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/wat-is-een-call-optie", changeFrequency: "monthly", priority: 0.7 },
  { path: "/inzichten/wat-is-een-putoptie", changeFrequency: "monthly", priority: 0.7 },
  { path: "/over-ons", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/aanmelden", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency,
    priority,
  }));
}
