import { FlexCol, H3 } from "@torthu/jacketui-components";
import type { CvEmployer } from "@/data/cvdata";
import { CvDateRange } from "./CvDateRange";
import { CvEntry, type CvEntryProps } from "./CvEntry";

export interface EmployerProps extends Omit<CvEntryProps, "heading"> {
  employer: CvEmployer;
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
      lang={lang}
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
