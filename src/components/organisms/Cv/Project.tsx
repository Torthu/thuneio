import { FlexCol, H3 } from "@torthu/jacketui-components";
import type { CvProject, Lang, Localized } from "@/data/cvdata";
import { CvDateRange } from "./CvDateRange";
import { CvEntry, type CvEntryProps } from "./CvEntry";
import { detailsLabel } from "./helpers/detailsLabel";

const roleLabels: Localized<string> = { no: "Rolle", en: "Role" };

export interface ProjectProps extends Omit<CvEntryProps, "heading" | "toggleLabel"> {
  project: CvProject;
  lang: Lang;
}

/** Project
 *
 * Use for a project on the CV: its dates, title, technologies and client, with the role and
 * summary in its details.
 *
 * @returns ReactNode
 *
 * @example
 *   <Project project={cvdata.projects[0]} lang="en" />
 */
export function Project({ project, lang, ...rest }: ProjectProps) {
  const { client, industry, role } = project;

  return (
    <CvEntry
      toggleLabel={detailsLabel(lang, project.title[lang])}
      heading={
        <FlexCol>
          <CvDateRange start={project.start} end={project.end} />
          <H3>{project.title[lang]}</H3>
          <span className="my-2 text-sm">{project.technologies.join(", ")}</span>
          {(client || industry) && (
            <span>
              @ {client} {industry && <>({industry[lang]})</>}
            </span>
          )}
        </FlexCol>
      }
      {...rest}
    >
      {role && (
        <div>
          {roleLabels[lang]}: {role[lang]}
        </div>
      )}
      <div>{project.summary[lang]}</div>
    </CvEntry>
  );
}
