import type { MetadataRoute } from "next";
import { alleSlugs, pad, type Taal } from "@/lib/dictionaries";
import { SITE_URL, taalversies } from "@/lib/metadata";

/**
 * De sitemap.xml van de site: alle pagina's in beide talen. Nieuw aanbod komt er
 * vanzelf in. Een nieuwe losse pagina voeg je hieronder toe aan `routes`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    ...alleSlugs("nl").map((slug) => `/aanbod/${slug}`),
    "/voorwaarden",
    "/privacy",
  ];
  const talen: Taal[] = ["nl", "en"];

  return routes.flatMap((route) =>
    talen.map((taal) => ({
      url: SITE_URL + pad(taal, route),
      alternates: { languages: taalversies(route) },
    })),
  );
}
