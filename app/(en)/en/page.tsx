import Nav from "@/components/Nav";
import Home from "@/components/Home";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionaries";
import { paginaMetadata } from "@/lib/metadata";

const t = getDictionary("en").meta;

export const metadata = paginaMetadata({
  taal: "en",
  route: "/",
  titel: { absolute: `${t.paginatitel} · ${t.titel}` },
  deeltitel: t.titel,
  beschrijving: t.beschrijving,
});

export default function Page() {
  return (
    <>
      <Nav taal="en" />
      <Home taal="en" />
      <Footer taal="en" />
    </>
  );
}
