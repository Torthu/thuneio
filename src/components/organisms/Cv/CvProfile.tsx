import {
  AvatarImage,
  Button,
  FlexCol,
  FlexRow,
  H1,
  type FlexColProps,
} from "@torthu/jacketui-components";
import { cvdata, type Lang } from "@/data/cvdata";

const currentEmployer = cvdata.employers.find((employer) => !employer.end);

export interface CvProfileProps extends FlexColProps {
  lang: Lang;
}

/** CvProfile
 *
 * The CV's side column: Torstein's picture, name, his current role and employer from cvdata, and
 * motto, then links to Forgejo, GitHub and LinkedIn.
 *
 * @returns ReactNode
 */
export function CvProfile({ lang, className = "", ...rest }: CvProfileProps) {
  return (
    <FlexCol
      className={`mx-auto w-full flex-none items-center justify-center gap-8 lg:w-96 print:mx-0 print:w-max print:items-start print:justify-start ${className}`}
      {...rest}
    >
      <FlexCol className="items-center justify-center gap-8 print:flex-row">
        <AvatarImage variant="huge" src="/torstein.jpeg" className="print:h-16 print:w-16" />
        <H1 className="flex flex-col items-center justify-center gap-2 text-center print:items-start print:gap-1 print:text-left">
          <span>Torstein Thune</span>
          {currentEmployer && (
            <span className="text-lg font-light">
              {currentEmployer.role[lang]}
              <span className="block">@ {currentEmployer.company}</span>
            </span>
          )}
        </H1>
        &quot;I fight for the user&quot;
      </FlexCol>

      <FlexRow className="justify-center gap-2 text-center lg:w-44 lg:flex-col lg:text-left print:hidden">
        <Button as="a" variant="primary" className="w-44 px-4 py-2" href="https://code.thune.io">
          Forgejo
        </Button>
        <Button
          as="a"
          variant="primary"
          className="w-44 px-4 py-2"
          href="https://github.com/torthu"
        >
          GitHub
        </Button>
        <Button
          as="a"
          variant="primary"
          className="w-44 px-4 py-2"
          href="https://no.linkedin.com/in/torstein-thune-3a7aa328"
        >
          LinkedIn
        </Button>
      </FlexRow>
    </FlexCol>
  );
}
