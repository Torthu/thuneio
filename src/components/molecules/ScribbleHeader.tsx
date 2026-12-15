import { PageHeader, type PageHeaderProps } from "@torthu/jacketui-components";

const scribbles = { label: "Scribbles", href: "/scribbles" };

export type ScribbleHeaderProps = Omit<PageHeaderProps, "breadcrumbs">;

/** ScribbleHeader
 *
 * Use for the top of a scribble: a breadcrumb back to the scribbles, then the title (`children`) as
 * the page's `H1`. Put when it was published in `subline`.
 *
 * @param as (default: "header") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <ScribbleHeader subline={<DateDisplay date={new Date("2026-12-09")} />}>Jank Ops</ScribbleHeader>
 */
export function ScribbleHeader({ as = "header", children, ...rest }: ScribbleHeaderProps) {
  return (
    <PageHeader as={as} breadcrumbs={[scribbles, { label: children }]} {...rest}>
      {children}
    </PageHeader>
  );
}
