import { Card, type CardProps } from "@torthu/jacketui-components";

/** Quote
 *
 * Use for a quotation set apart from the running text.
 *
 * @param as (default: "blockquote") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <Quote>Composition is the essence of programming.</Quote>
 */
export function Quote({ as = "blockquote", className = "", ...rest }: CardProps) {
  return (
    <Card
      as={as}
      variant="text"
      className={`my-4 bg-jui-tint/5 text-lg shadow-lg ${className}`}
      {...rest}
    />
  );
}
