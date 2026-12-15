import { SubText, type SubTextProps } from "@torthu/jacketui-components";

const yearMonth = (date: Date) => `${date.getFullYear()}-${`0${date.getMonth() + 1}`.slice(-2)}`;

export interface CvDateRangeProps extends Omit<SubTextProps, "start"> {
  start: Date;
  end?: Date;
}

/** CvDateRange
 *
 * Use for the months a CV entry ran, as `YYYY-MM - YYYY-MM`, or `YYYY-MM -` while it runs, drawn as
 * {@link SubText}.
 *
 * @param end (optional) the month it ended; absent while ongoing
 * @param as (default: "div") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <CvDateRange start={new Date(2025, 1)} end={new Date(2026, 11)} /> // => 2025-02 - 2026-12
 *   <CvDateRange start={new Date(2025, 1)} /> // => 2025-02 -
 */
export function CvDateRange({ start, end, as = "div", ...rest }: CvDateRangeProps) {
  return (
    <SubText as={as} {...rest}>
      {yearMonth(start)} -{end && ` ${yearMonth(end)}`}
    </SubText>
  );
}
