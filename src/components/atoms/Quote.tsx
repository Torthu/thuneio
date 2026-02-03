import BaseComponent, { BaseComponentProps } from "./BaseComponent";

/** H2
 * subheader - text-xl font-extralight
 *
 * @param as string | ReactComponent (default: "h1") Which DOM/React component to render as
 *
 * @example
 *   <H2 as="h1">h1 with h2 styling</H1>
 *
 * @returns ReactNode
 */
export default function Quote({
  className = "",
  as = "blockquote",
  ...rest
}: BaseComponentProps) {
  className = `text-lg my-4 p-4 bg-black/10 shadow-lg border border-white/10 rounded ${className}`;

  return <BaseComponent {...rest} className={className} as={as} />;
}
