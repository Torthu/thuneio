import { A, Article, H1, Li, P, Section } from "@/components";
import DateDisplay from "@/components/atoms/DateDisplay";
import { FlexRow, SectionHeader } from "@torthu/jacketui-components";

export const metadata = {
  title: "The Great Tech Breakup | Thune.io",
  description: "It is time for us Europeans to break up with America.",
};

export default function TheGreatTechBreakup() {
  return (
    <Article>
      <H1>The Great Tech Breakup</H1>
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
    </Article>
  );
}
