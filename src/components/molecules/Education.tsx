import { Card, H3, type CardProps } from "@torthu/jacketui-components";
import type { CvEducation, Lang } from "@/data/cvdata";
import { CvDateRange } from "./CvDateRange";

export interface EducationProps extends CardProps {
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
    <Card className={`flex flex-col print:border-0 print:p-0 ${className}`} {...rest}>
      <CvDateRange start={education.start} end={education.end} />
      <H3>{education.degree[lang]}</H3>
      <span>@ {education.institution[lang]}</span>
    </Card>
  );
}
