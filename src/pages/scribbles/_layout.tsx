import type { ReactNode } from "react";
import { FlexCol } from "@torthu/jacketui-components";

export default async function ScribblesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <FlexCol className="mx-auto mb-8 gap-6 p-6">{children}</FlexCol>
      <FlexCol
        as="footer"
        className="my-8 border-t border-jui-fg/20 py-8 text-center text-jui-fg/60"
      >
        &copy; Torstein Thune
      </FlexCol>
    </>
  );
}
