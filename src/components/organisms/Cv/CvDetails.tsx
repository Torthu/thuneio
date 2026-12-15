import type { ReactNode } from "react";
import { AcademicCapIcon, BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { FlexCol, SectionHeader, type FlexColProps } from "@torthu/jacketui-components";
import { ComputerDesktopIcon } from "@torthu/jacketui-components/icons";
import { Education } from "@/components/molecules/Education";
import { Employer } from "@/components/molecules/Employer";
import { Project } from "@/components/molecules/Project";
import { cvdata, type Lang, type Localized } from "@/data/cvdata";

const headings = {
  technologies: { no: "Teknologi", en: "Technologies" },
  education: { no: "Utdanning", en: "Education" },
  employers: { no: "Arbeidsgivere", en: "Employers" },
  projects: { no: "Prosjekter", en: "Projects" },
  hobbyProjects: { no: "Hobbyprosjekter", en: "Hobby Projects" },
} satisfies Record<string, Localized<string>>;

const technologies = [
  ...new Set([...cvdata.projects, ...cvdata.hobbyProjects].flatMap((p) => p.technologies)),
].join(", ");

const CvSectionHeader = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <SectionHeader className="mt-4">
    <span className="flex items-center gap-2">
      {icon}
      {children}
    </span>
  </SectionHeader>
);

const iconClasses = "size-6 print:hidden";

export interface CvDetailsProps extends FlexColProps {
  lang: Lang;
}

/** CvDetails
 *
 * The CV's main column: the summary, technologies, education, employers and projects.
 *
 * @returns ReactNode
 */
export function CvDetails({ lang, className = "", ...rest }: CvDetailsProps) {
  return (
    <FlexCol variant="relaxed" className={className} {...rest}>
      <div>{cvdata.summary[lang]}</div>

      <CvSectionHeader icon={<ComputerDesktopIcon className={iconClasses} />}>
        {headings.technologies[lang]}
      </CvSectionHeader>
      {technologies}

      <CvSectionHeader icon={<AcademicCapIcon className={iconClasses} />}>
        {headings.education[lang]}
      </CvSectionHeader>
      {cvdata.education.map((education, i) => (
        <Education key={`education-${i}`} education={education} lang={lang} />
      ))}

      <CvSectionHeader icon={<BuildingOfficeIcon className={iconClasses} />}>
        {headings.employers[lang]}
      </CvSectionHeader>
      {cvdata.employers.map((employer, i) => (
        <Employer key={`employer-${i}`} employer={employer} lang={lang} />
      ))}

      <CvSectionHeader icon={<ComputerDesktopIcon className={iconClasses} />}>
        {headings.projects[lang]}
      </CvSectionHeader>
      {cvdata.projects.map((project, i) => (
        <Project key={`project-${i}`} project={project} lang={lang} />
      ))}

      <CvSectionHeader icon={<ComputerDesktopIcon className={iconClasses} />}>
        {headings.hobbyProjects[lang]}
      </CvSectionHeader>
      {cvdata.hobbyProjects.map((project, i) => (
        <Project key={`hobby-project-${i}`} project={project} lang={lang} />
      ))}
    </FlexCol>
  );
}
