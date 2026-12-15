import { BaseComponent, type BaseComponentProps } from "@torthu/jacketui-base";

export interface DateDisplayProps extends BaseComponentProps {
  date: Date;
}

/** DateDisplay
 *
 * Use for a date as `YYYY-MM-DD`, in the build's local time zone.
 *
 * @param as (default: "time") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <DateDisplay date={new Date("2026-12-09")} /> // => 2026-12-09
 */
export function DateDisplay({ date, as = "time", className = "", ...rest }: DateDisplayProps) {
  const isoDate = `${date.getFullYear()}-${`0${date.getMonth() + 1}`.slice(-2)}-${`0${date.getDate()}`.slice(-2)}`;

  return (
    <BaseComponent as={as} dateTime={isoDate} className={`opacity-60 ${className}`} {...rest}>
      {isoDate}
    </BaseComponent>
  );
}
