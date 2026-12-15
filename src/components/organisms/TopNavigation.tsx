import { AvatarImage, FlexRow, type FlexRowProps } from "@torthu/jacketui-components";
import { SectionTabs } from "./SectionTabs";
import { ThemeSwitch } from "./ThemeSwitch";

/** TopNavigation
 *
 * The site header: the avatar and name linking home, then tabs to the CV and the scribbles, drawn
 * on the header's bottom rule, and the theme switch. Hidden in print.
 *
 * @param as (default: "header") the element or component to render as
 * @returns ReactNode
 */
export function TopNavigation({ as = "header", className = "", ...rest }: FlexRowProps) {
  return (
    <FlexRow
      as={as}
      className={`w-full flex-wrap items-center justify-between gap-2 border-b border-jui-fg/20 px-4 pt-4 print:hidden ${className}`}
      {...rest}
    >
      <FlexRow as="a" href="/" variant="tight" className="items-center">
        <AvatarImage src="/torstein.jpeg" />
        <span className="text-lg">Torstein Thune</span>
      </FlexRow>

      <FlexRow variant="tight" className="items-center">
        <SectionTabs className="border-b-0" />
        <ThemeSwitch />
      </FlexRow>
    </FlexRow>
  );
}
