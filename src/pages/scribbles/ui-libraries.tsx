import { A, FlexCol, P, SectionHeader } from "@torthu/jacketui-components";
import { ScribbleHeader } from "@/components";

export default function UILibraries() {
  return (
    <>
      <title>UI Libraries | Thune.io</title>
      <meta name="description" content="Personal website of Torstein Thune" />
      <ScribbleHeader>UI Libraries</ScribbleHeader>

      <P>
        This is a collection of interesting component libraries for my own
        personal future reference.
      </P>

      <FlexCol variant="relaxed">
        <SectionHeader>Tailwind UI (Tailwind Labs)</SectionHeader>
        <A href="https://tailwindui.com/">tailwindui.com</A>

        <SectionHeader>shadcn/ui</SectionHeader>
        <A href="https://ui.shadcn.com/">shadcn/ui</A>

        <SectionHeader>Radix UI</SectionHeader>
        <A href="https://www.radix-ui.com/">radix-ui.com</A>

        <SectionHeader>Headless UI (Tailwind Labs)</SectionHeader>
        <A href="https://headlessui.com/">headlessui.com</A>
      </FlexCol>
    </>
  );
}
