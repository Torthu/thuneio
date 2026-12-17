import { FlexCol, H3, type FlexColProps } from "@torthu/jacketui-components";
import type { CvEducation, Lang } from "@/data/cvdata";
import { CvDateRange } from "./CvDateRange";

export interface EducationProps extends FlexColProps {
  education: CvEducation;
  lang: Lang;
}

/** Education
 *
 * Use for a degree on the CV: its dates, the degree and the institution.
 *
 * @returns ReactNode
 *
 * @example
 *   <Education education={cvdata.education[0]} lang="en" />
 */
export function Education({ education, lang, className = "", ...rest }: EducationProps) {
  return (
    <FlexCol className={className} {...rest}>
      <CvDateRange start={education.start} end={education.end} />
      <H3>{education.degree[lang]}</H3>
      <span>@ {education.institution[lang]}</span>
    </FlexCol>
  );
}
