import { FlexCol, P, Section, SectionHeader } from "@torthu/jacketui-components";
import { ScribbleHeader } from "@/components";

export default function TheGreatTechBreakup() {
  return (
    <FlexCol as="article" variant="loose">
      <title>The Great Tech Breakup | Thune.io</title>
      <meta name="description" content="It is time for us Europeans to break up with America." />
      <ScribbleHeader>The Great Tech Breakup</ScribbleHeader>
      <P>
        During the span of my life I've seen a deepening dependency on American
        tech here in Europe. Having been a largely good relationship, it is
        turning toxic. It is time to break up.
      </P>

      <Section>
        <SectionHeader>Why break up?</SectionHeader>
        <P></P>
      </Section>

      <Section>
        <SectionHeader>Who to go to?</SectionHeader>
      </Section>
    </FlexCol>
  );
}
