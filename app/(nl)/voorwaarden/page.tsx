import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Voorwaarden from "@/components/Voorwaarden";
import { getDictionary } from "@/lib/dictionaries";
import { paginaMetadata } from "@/lib/metadata";

const TAAL = "nl" as const;
const t = getDictionary(TAAL).voorwaarden;

export const metadata = paginaMetadata({
  taal: TAAL,
  route: "/voorwaarden",
  titel: t.titel,
  beschrijving: t.beschrijving,
});

export default function Pagina() {
  return (
    <>
      <Nav taal={TAAL} />
      <Voorwaarden taal={TAAL} />
      <Footer taal={TAAL} />
    </>
  );
}
