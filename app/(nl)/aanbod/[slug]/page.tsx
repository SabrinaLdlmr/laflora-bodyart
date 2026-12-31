import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AanbodDetail from "@/components/AanbodDetail";
import { alleSlugs, vindAanbodItem } from "@/lib/dictionaries";
import { paginaMetadata } from "@/lib/metadata";

const TAAL = "nl" as const;

export function generateStaticParams() {
  return alleSlugs(TAAL).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = vindAanbodItem(TAAL, params.slug);
  if (!item) return {};
  return paginaMetadata({
    taal: TAAL,
    route: `/aanbod/${item.slug}`,
    titel: item.naam,
    beschrijving: item.kort,
  });
}

export default function Pagina({ params }: { params: { slug: string } }) {
  const item = vindAanbodItem(TAAL, params.slug);
  if (!item) notFound();

  return (
    <>
      <Nav taal={TAAL} />
      <AanbodDetail item={item} taal={TAAL} />
      <Footer taal={TAAL} />
    </>
  );
}
