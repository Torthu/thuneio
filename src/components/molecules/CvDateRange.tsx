import { BaseComponent, type BaseComponentProps } from "@torthu/jacketui-base";

const yearMonth = (date: Date) => `${date.getFullYear()}-${`0${date.getMonth() + 1}`.slice(-2)}`;

export interface CvDateRangeProps extends Omit<BaseComponentProps, "start"> {
  start: Date;
  end: Date;
}

/** CvDateRange
 *
 * Use for the months a CV entry ran, as `YYYY-MM - YYYY-MM`.
 *
 * @param as (default: "div") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <CvDateRange start={new Date(2025, 1)} end={new Date(2026, 11)} /> // => 2025-02 - 2026-12
 */
export function CvDateRange({ start, end, as = "div", className = "", ...rest }: CvDateRangeProps) {
  return (
    <BaseComponent as={as} className={`text-gray-400 ${className}`} {...rest}>
      {yearMonth(start)} - {yearMonth(end)}
    </BaseComponent>
  );
}
