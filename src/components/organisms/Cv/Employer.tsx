import { FlexCol, H3 } from "@torthu/jacketui-components";
import type { CvEmployer, Lang } from "@/data/cvdata";
import { CvDateRange } from "./CvDateRange";
import { CvEntry, type CvEntryProps } from "./CvEntry";
import { detailsLabel } from "./helpers/detailsLabel";

export interface EmployerProps extends Omit<CvEntryProps, "heading" | "toggleLabel"> {
  employer: CvEmployer;
  lang: Lang;
}

/** Employer
 *
 * Use for a job on the CV: its dates, role and company, with the summary in its details.
 *
 * @returns ReactNode
 *
 * @example
 *   <Employer employer={cvdata.employers[0]} lang="en" />
 */
export function Employer({ employer, lang, ...rest }: EmployerProps) {
  return (
    <CvEntry
      toggleLabel={detailsLabel(lang, `${employer.role[lang]}, ${employer.company}`)}
      heading={
        <FlexCol>
          <CvDateRange start={employer.start} end={employer.end} />
          <H3>{employer.role[lang]}</H3>
          <span>
            @ {employer.company} ({employer.industry[lang]})
          </span>
        </FlexCol>
      }
      {...rest}
    >
      <div>{employer.summary[lang]}</div>
    </CvEntry>
  );
}
