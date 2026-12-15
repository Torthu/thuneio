import { SubText, type SubTextProps } from "@torthu/jacketui-components";

export interface DateDisplayProps extends SubTextProps {
  date: Date;
}

/** DateDisplay
 *
 * Use for a date as `YYYY-MM-DD`, in the build's local time zone, drawn as {@link SubText}.
 *
 * @param as (default: "time") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <DateDisplay date={new Date("2026-12-09")} /> // => 2026-12-09
 */
export function DateDisplay({ date, as = "time", ...rest }: DateDisplayProps) {
  const isoDate = `${date.getFullYear()}-${`0${date.getMonth() + 1}`.slice(-2)}-${`0${date.getDate()}`.slice(-2)}`;

  return (
    <SubText as={as} dateTime={isoDate} {...rest}>
      {isoDate}
    </SubText>
  );
}
