"use client";

import { useId, useState, type ReactNode } from "react";
import { DisclosureButton, FlexCol, FlexRow, type FlexColProps } from "@torthu/jacketui-components";

// The button's ::after spans the heading row, so a click anywhere on the row toggles.
const spanHeadingRow = "after:absolute after:inset-0";

export interface CvEntryProps extends FlexColProps {
  heading: ReactNode;
  toggleLabel: string;
}

/** CvEntry
 *
 * Use for an item on the CV whose details open below its heading. A click anywhere on the heading
 * row opens and closes them. Closed details are hidden, not unmounted, so print shows them.
 *
 * @param heading shown while closed, such as the dates, the title and where. It must not hold links
 *   or other interactive content, because the toggle's ::after overlay covers the heading row.
 * @param toggleLabel the toggle's accessible name, naming the entry, such as "Show details: Netlin"
 * @param children the details
 * @returns ReactNode
 *
 * @example
 *   <CvEntry heading={<H3>Netlin</H3>} toggleLabel="Show details: Netlin">{summary}</CvEntry>
 */
export function CvEntry({ heading, toggleLabel, children, className = "", ...rest }: CvEntryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();

  return (
    <FlexCol className={className} {...rest}>
      <FlexRow variant="relaxed" className="relative items-center justify-between">
        {heading}
        <DisclosureButton
          label={toggleLabel}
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
    </FlexCol>
  );
}
