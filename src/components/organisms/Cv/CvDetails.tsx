import type { ReactNode } from "react";
import { AcademicCapIcon, BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { FlexCol, SectionHeader, Timeline, type FlexColProps } from "@torthu/jacketui-components";
import { ComputerDesktopIcon } from "@torthu/jacketui-components/icons";
import { CvTimelineItem } from "@/components/molecules/CvTimelineItem";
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
 * The CV's main column: the summary and technologies, then the education, employers and projects,
 * each on a timeline.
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
      <Timeline>
        {cvdata.education.map((education, i) => (
          <CvTimelineItem key={i}>
            <Education education={education} lang={lang} />
          </CvTimelineItem>
        ))}
      </Timeline>

      <CvSectionHeader icon={<BuildingOfficeIcon className={iconClasses} />}>
        {headings.employers[lang]}
      </CvSectionHeader>
      <Timeline>
        {cvdata.employers.map((employer, i) => (
          <CvTimelineItem key={i} ongoing={!employer.end}>
            <Employer employer={employer} lang={lang} />
          </CvTimelineItem>
        ))}
      </Timeline>

      <CvSectionHeader icon={<ComputerDesktopIcon className={iconClasses} />}>
        {headings.projects[lang]}
      </CvSectionHeader>
      <Timeline>
        {cvdata.projects.map((project, i) => (
          <CvTimelineItem key={i} ongoing={!project.end}>
            <Project project={project} lang={lang} />
          </CvTimelineItem>
        ))}
      </Timeline>

      <CvSectionHeader icon={<ComputerDesktopIcon className={iconClasses} />}>
        {headings.hobbyProjects[lang]}
      </CvSectionHeader>
      <Timeline>
        {cvdata.hobbyProjects.map((project, i) => (
          <CvTimelineItem key={i} ongoing={!project.end}>
            <Project project={project} lang={lang} />
          </CvTimelineItem>
        ))}
      </Timeline>
    </FlexCol>
  );
}
