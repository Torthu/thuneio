"use client";

import { useRouter } from "waku";
import { A, TabNav, type TabNavProps } from "@torthu/jacketui-components";

const sections = [
  { label: "CV", href: "/cv", paths: /^\/cv\/?$/ },
  { label: "Scribbles", href: "/scribbles", paths: /^\/($|scribbles(\/|$))/ },
];

/** SectionTabs
 *
 * Tabs to the site's sections, the CV and the scribbles, with the one holding the current page
 * marked. The front page is the scribbles.
 *
 * @param as (default: "nav") the element or component to render as
 * @returns ReactNode
 */
export function SectionTabs({ "aria-label": ariaLabel = "Sections", ...rest }: TabNavProps) {
  const { path } = useRouter();

  return (
    <TabNav aria-label={ariaLabel} {...rest}>
      {sections.map(({ label, href, paths }) => (
        <A
          key={href}
          variant="tab"
          href={href}
          aria-current={paths.test(path) ? "page" : undefined}
        >
          {label}
        </A>
      ))}
    </TabNav>
  );
}
