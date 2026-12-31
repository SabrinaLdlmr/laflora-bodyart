import type { ReactNode } from "react";
import Skelet from "@/components/Skelet";
import { layoutMetadata } from "@/lib/metadata";

/** De layout van alle Engelse pagina's. */
export const metadata = layoutMetadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <Skelet taal="en">{children}</Skelet>;
}
