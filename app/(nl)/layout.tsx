import type { ReactNode } from "react";
import Skelet from "@/components/Skelet";
import { layoutMetadata } from "@/lib/metadata";

/** De layout van alle Nederlandse pagina's. */
export const metadata = layoutMetadata("nl");

export default function Layout({ children }: { children: ReactNode }) {
  return <Skelet taal="nl">{children}</Skelet>;
}
