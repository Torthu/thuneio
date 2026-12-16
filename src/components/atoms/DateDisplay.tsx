import { SubText, type SubTextProps } from "@torthu/jacketui-components";

export interface DateDisplayProps extends SubTextProps {
  date: string;
}

/** DateDisplay
 *
 * Use for a date, drawn as {@link SubText}.
 *
 * @param date the date as `YYYY-MM-DD`, shown as given
 * @param as (default: "time") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <DateDisplay date="2026-12-09" /> // => 2026-12-09
 */
export function DateDisplay({ date, as = "time", ...rest }: DateDisplayProps) {
  return (
    <SubText as={as} dateTime={date} {...rest}>
      {date}
    </SubText>
  );
}
