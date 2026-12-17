import { A, FlexCol, P, Section, SectionHeader } from "@torthu/jacketui-components";
import { ScribbleHeader } from "@/components";

/** JankOps
 *
 * Unrouted draft of the Jank Ops scribble. Move it into `src/pages/(scribbles)/scribbles/` when it
 * is finished.
 *
 * @returns ReactNode
 */
export function JankOps() {
  return (
    <FlexCol as="article" variant="loose">
      <ScribbleHeader>Jank Ops</ScribbleHeader>
      <P>
        React recently experienced a{" "}
        <A href="https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components">
          critical security issue dubbed "React2Shell"
        </A>
        . The issue, as the name implies, allowed for remote code execution,
        meaning millions of servers running React Server Components were at risk
        of being taken over.
      </P>
      <P>
        Full disclosure, this site's server was exploited. I'm not sure how much
        crypto you can mine on a{" "}
        <A href="https://www.scaleway.com/en/pricing/virtual-instances/">
          Scaleway Stardust
        </A>{" "}
        instance, but I guess my attacker knows at this point.
      </P>

      <Section>
        <SectionHeader>Setting up a new server: the stack</SectionHeader>
      </Section>
    </FlexCol>
  );
}
