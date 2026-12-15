import "../styles.css";
import type { ReactNode } from "react";
import { FlexCol } from "@torthu/jacketui-components";
import { TopNavigation } from "@/components";

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <FlexCol className="relative mx-auto min-h-screen w-full max-w-5xl gap-4 md:w-10/12">
      <TopNavigation />
      <main className="relative grow">{children}</main>
      <FlexCol
        as="footer"
        className="my-8 border-t border-jui-fg/20 py-8 text-center text-jui-fg/60 print:hidden"
      >
        &copy; Torstein Thune
      </FlexCol>
    </FlexCol>
  );
}
