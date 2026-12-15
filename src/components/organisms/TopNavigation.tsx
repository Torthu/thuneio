import { A, AvatarImage, FlexRow, type FlexRowProps } from "@torthu/jacketui-components";

/** TopNavigation
 *
 * The site header: the avatar and name linking home, then links to the CV and the scribbles.
 * Hidden in print.
 *
 * @param as (default: "nav") the element or component to render as
 * @returns ReactNode
 */
export function TopNavigation({ as = "nav", className = "", ...rest }: FlexRowProps) {
  return (
    <FlexRow
      as={as}
      className={`w-full items-center justify-between gap-2 border-b border-gray-400 p-4 dark:border-gray-600 print:hidden ${className}`}
      {...rest}
    >
      <FlexRow as="a" href="/" variant="tight" className="items-center">
        <AvatarImage src="/torstein.jpeg" />
        <span className="text-lg">Torstein Thune</span>
      </FlexRow>

      <FlexRow variant="tight" className="justify-end">
        <A variant="navigation" href="/cv">
          CV
        </A>
        <A variant="navigation" href="/scribbles">
          Scribbles
        </A>
      </FlexRow>
    </FlexRow>
  );
}
