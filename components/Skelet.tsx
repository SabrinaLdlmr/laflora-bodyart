import type { ReactNode } from "react";
import type { Taal } from "@/lib/dictionaries";
import "@fontsource/grandstander/latin-400-italic.css";
import "@fontsource/grandstander/latin-500-italic.css";
import "@fontsource/grandstander/latin-600-italic.css";
import "@fontsource/jost/latin-300.css";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@/app/globals.css";

/**
 * De buitenkant van elke pagina: lettertypes, stijlen en de taal van de pagina.
 * Nederlands en Engels hebben elk een eigen layout die dit gebruikt, zodat
 * zoekmachines en schermlezers de juiste taal doorkrijgen.
 */
export default function Skelet({ taal, children }: { taal: Taal; children: ReactNode }) {
  return (
    <html lang={taal}>
      <body>{children}</body>
    </html>
  );
}
