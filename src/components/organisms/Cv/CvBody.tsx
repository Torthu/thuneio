import { FlexCol, type FlexColProps } from "@torthu/jacketui-components";
import type { Lang } from "@/data/cvdata";
import { CvDetails } from "./CvDetails";
import { CvProfile } from "./CvProfile";

export interface CvBodyProps extends FlexColProps {
  lang: Lang;
}

/** CvBody
 *
 * Use for the whole CV in one language: the profile beside the details.
 *
 * @param lang the language it is written in, also set as its `lang` attribute
 * @returns ReactNode
 *
 * @example
 *   <CvBody lang="en" />
 */
export function CvBody({ lang, className = "", ...rest }: CvBodyProps) {
  return (
    <FlexCol
      lang={lang}
      className={`mx-auto my-12 max-w-5xl items-start justify-center gap-12 p-6 lg:flex-row lg:p-12 print:my-2 print:p-2 ${className}`}
      {...rest}
    >
      <CvProfile lang={lang} />
      <CvDetails lang={lang} />
    </FlexCol>
  );
}
