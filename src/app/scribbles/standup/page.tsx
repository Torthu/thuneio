import { Article, H1, Li, P, Section, SectionHeader } from "@/components";

export const metadata = {
  title: "Standup",
  description: "Guidelines for daily standup meetings",
};

export default function Standup() {
  return (
    <Article>
      <H1>Standup</H1>
      <P>
        Standups are short daily meetings to sync the team. Goal: Keep the team
        aligned and identify blockers quickly. Background. We work in cycles,
        with set themes for each cycle. Daily standups help us stay on track and
        adapt as needed.
      </P>
      <Section>
        <SectionHeader>The three questions</SectionHeader>
        <ul>
          <Li>What did I do yesterday?</Li>
          <Li>What will I do today?</Li>
          <Li>Are there any blockers in my way?</Li>
        </ul>
      </Section>
      <Section>
        <SectionHeader>Meeting place</SectionHeader>
        <P>We meet where we work.</P>
        <ul>
          <Li>In person: Around my desk</Li>
          <Li>Remote: Teams link</Li>
        </ul>
        <P>
          Discussions: “Take It Offline” Story telling: “Tell the headline, not
          the whole story”
        </P>
      </Section>
      <Section>
        <SectionHeader>When</SectionHeader>
        <P>
          The standup is supposed to be quick, therefore it is held every day
          right before lunch.
        </P>
      </Section>
    </Article>
  );
}
