import { notFound } from "next/navigation";

/** Vangt adressen op die niet bestaan, zodat de 404 de stijl van de site houdt. */
export default function Onbekend() {
  notFound();
}
