"use client";

import { useId, useState, type ReactNode } from "react";
import {
  Card,
  DisclosureButton,
  FlexCol,
  FlexRow,
  type CardProps,
} from "@torthu/jacketui-components";
import type { Lang, Localized } from "@/data/cvdata";

const detailsLabels: Localized<string> = { no: "Vis detaljer", en: "Show details" };

// The button's ::after spans the heading row, so a click anywhere on the row toggles.
const spanHeadingRow = "after:absolute after:inset-0";

export interface CvEntryProps extends CardProps {
  heading: ReactNode;
  lang: Lang;
}

/** CvEntry
 *
 * Use for an item on the CV whose details open below its heading. A click anywhere on the heading
 * row opens and closes them. Closed details are hidden, not unmounted, so print shows them.
 *
 * @param heading shown while closed, such as the dates, the title and where
 * @param lang the language of the toggle's label
 * @param children the details
 * @returns ReactNode
 *
 * @example
 *   <CvEntry heading={<H3>Netlin</H3>} lang="en">{summary}</CvEntry>
 */
export function CvEntry({ heading, lang, children, className = "", ...rest }: CvEntryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();

  return (
    <Card className={`flex flex-col print:border-0 print:p-0 ${className}`} {...rest}>
      <FlexRow variant="relaxed" className="relative items-center justify-between">
        {heading}
        <DisclosureButton
          label={detailsLabels[lang]}
          isOpen={isOpen}
          aria-controls={detailsId}
          onClick={() => setIsOpen(!isOpen)}
          className={`shrink-0 print:hidden ${spanHeadingRow}`}
        />
      </FlexRow>
      <FlexCol
        id={detailsId}
        variant="tight"
        className={`mt-2 border-l-2 border-jui-fg/20 px-2 print:flex print:border-0 print:px-0 ${isOpen ? "" : "hidden"}`}
      >
        {children}
      </FlexCol>
    </Card>
  );
}
