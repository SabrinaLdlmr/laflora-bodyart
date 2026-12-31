import type { Metadata } from "next";
import { DEELBEELD, getDictionary, pad, type Taal } from "@/lib/dictionaries";

/**
 * Vercel vult VERCEL_PROJECT_PRODUCTION_URL zelf met het productiedomein,
 * dus met www.laflorabodyart.nl. Dat werkt ook in de voorbeeldversies.
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://www.laflorabodyart.nl";

/** De adressen van dezelfde pagina in beide talen, voor hreflang en de sitemap. */
export function taalversies(route: string) {
  return {
    nl: SITE_URL + pad("nl", route),
    en: SITE_URL + pad("en", route),
    "x-default": SITE_URL + pad("nl", route),
  };
}

/** De basis voor alle pagina's in een taal. Staat in de layout van die taal. */
export function layoutMetadata(taal: Taal): Metadata {
  const { titel, beschrijving } = getDictionary(taal).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: titel, template: `%s · ${titel}` },
    description: beschrijving,
    openGraph: deelgegevens(taal, titel, beschrijving),
  };
}

/**
 * De gegevens van één pagina: titel, omschrijving, deelbeeld, het vaste adres
 * (canonical) en de koppeling met dezelfde pagina in de andere taal (hreflang).
 *
 * `route` is het Nederlandse pad, dus zonder /en. `deeltitel` is de titel die
 * verschijnt als iemand de pagina deelt. Zonder deeltitel is dat de gewone titel.
 *
 * De naam La Flora Body Art komt vanzelf achter de titel. Alleen op de homepage doet
 * Next.js dat niet betrouwbaar, daarom geeft die de hele titel mee met `absolute`.
 */
export function paginaMetadata({
  taal,
  route,
  titel,
  beschrijving,
  deeltitel = typeof titel === "string" ? titel : titel.absolute,
}: {
  taal: Taal;
  route: string;
  titel: string | { absolute: string };
  beschrijving: string;
  deeltitel?: string;
}): Metadata {
  return {
    title: titel,
    description: beschrijving,
    alternates: { canonical: SITE_URL + pad(taal, route), languages: taalversies(route) },
    openGraph: deelgegevens(taal, deeltitel, beschrijving),
  };
}

function deelgegevens(taal: Taal, titel: string, beschrijving: string): Metadata["openGraph"] {
  return {
    title: titel,
    description: beschrijving,
    type: "website",
    locale: taal === "nl" ? "nl_NL" : "en_GB",
    images: [{ url: DEELBEELD, width: 1200, height: 630, alt: titel }],
  };
}
