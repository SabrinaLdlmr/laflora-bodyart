import Nav from "@/components/Nav";
import Home from "@/components/Home";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionaries";
import { paginaMetadata } from "@/lib/metadata";

const t = getDictionary("nl").meta;

export const metadata = paginaMetadata({
  taal: "nl",
  route: "/",
  titel: { absolute: `${t.paginatitel} · ${t.titel}` },
  deeltitel: t.titel,
  beschrijving: t.beschrijving,
});

export default function Pagina() {
  return (
    <>
      <Nav taal="nl" />
      <Home taal="nl" />
      <Footer taal="nl" />
    </>
  );
}
