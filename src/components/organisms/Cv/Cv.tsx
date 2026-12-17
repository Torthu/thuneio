import { FlexCol, type FlexColProps } from "@torthu/jacketui-components";
import { CvBody } from "./CvBody";
import { CvLanguageSwitch } from "./CvLanguageSwitch";
import { cvLangScript } from "./cvLangScript";

/** Cv
 *
 * Torstein's CV in Norwegian and English, with a switch between them. Both languages are in the
 * page, and `data-cv-lang` on `<html>` picks the one shown; without it, as without JavaScript, the
 * CV is Norwegian. The inline script sets it before the CV paints: Norwegian for a Scandinavian
 * browser, English otherwise.
 *
 * @returns ReactNode
 */
export function Cv({ className = "", ...rest }: FlexColProps) {
  return (
    <FlexCol className={`print:text-xs ${className}`} {...rest}>
      <script dangerouslySetInnerHTML={{ __html: cvLangScript }} />
      <CvLanguageSwitch className="absolute top-4 right-4 print:hidden" />
      <CvBody lang="no" className="cv-en:hidden" />
      <CvBody lang="en" className="hidden cv-en:flex" />
    </FlexCol>
  );
}
