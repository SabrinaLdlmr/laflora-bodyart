import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Tekstpagina from "@/components/Tekstpagina";
import { getDictionary } from "@/lib/dictionaries";
import { paginaMetadata } from "@/lib/metadata";

const TAAL = "nl" as const;
const t = getDictionary(TAAL).privacy;

export const metadata = paginaMetadata({
  taal: TAAL,
  route: "/privacy",
  titel: t.titel,
  beschrijving: t.beschrijving,
});

export default function Pagina() {
  return (
    <>
      <Nav taal={TAAL} />
      <Tekstpagina taal={TAAL} soort="privacy" />
      <Footer taal={TAAL} />
    </>
  );
}
