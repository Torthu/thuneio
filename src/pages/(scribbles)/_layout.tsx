import type { ReactNode } from "react";
import { FlexCol } from "@torthu/jacketui-components";

export default async function ScribblesLayout({ children }: { children: ReactNode }) {
  return <FlexCol className="mx-auto mb-8 gap-6 p-6">{children}</FlexCol>;
}
