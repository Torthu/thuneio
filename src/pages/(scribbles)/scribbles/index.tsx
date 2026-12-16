import { FlexCol, H1, H2, LinkCard } from "@torthu/jacketui-components";
import { DateDisplay } from "@/components";

const scribbles = [
  {
    href: "/scribbles/engineering-in-the-age-of-ai",
    title: "Engineering in the age of AI",
    published: "2026-12-09",
    summary:
      "Going from programmer to agent tech lead: intent, taste, constraints and foundation.",
  },
  {
    href: "/scribbles/composable-react-components",
    title: "Composable React Components",
    published: "2025-12-10",
    summary: "Composability and reusability in React components.",
  },
  {
    href: "/scribbles/digital-uavhengighet-hva-med-appene",
    title: "Digital uavhengighet: hva med alle disse viktige appene da?",
    published: "2025-09-30",
    summary: "Vi har solgt sjelen til amerikanske IT-monopolister, er det så lurt da?",
  },
  {
    href: "/scribbles/designsystems",
    title: "Design Systems",
    published: "2023-09-04",
    summary: "A quick list of design systems for future inspiration.",
  },
];

export default function ScribblesIndex() {
  return (
    <>
      <title>Torstein's scribbles</title>
      <meta name="description" content="A collection of notes and scribbles." />
      <link rel="canonical" href="https://thune.io/" />
      <H1 className="mb-4">Notes and scribbles</H1>

      <FlexCol variant="relaxed">
        {scribbles.map(({ href, title, published, summary }) => (
          <LinkCard key={href} href={href}>
            <DateDisplay date={published} />
            <H2>{title}</H2>
            <span>{summary}</span>
          </LinkCard>
        ))}
      </FlexCol>
    </>
  );
}
