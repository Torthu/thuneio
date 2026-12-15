import { TimelineItem, type TimelineItemProps } from "@torthu/jacketui-components";
import { CircleDotIcon, CircleIcon } from "@torthu/jacketui-components/icons";

const markerClasses = "absolute inset-0 size-5";

export interface CvTimelineItemProps extends Omit<TimelineItemProps, "marker"> {
  ongoing?: boolean;
}

/** CvTimelineItem
 *
 * Use for an entry on one of the CV's timelines, marked on the rail with a dot while ongoing and a
 * ring once ended.
 *
 * @param ongoing (default: false) whether the entry still runs
 * @returns ReactNode
 *
 * @example
 *   <Timeline>
 *     <CvTimelineItem ongoing={!employer.end}><Employer employer={employer} lang="en" /></CvTimelineItem>
 *   </Timeline>
 */
export function CvTimelineItem({ ongoing = false, ...rest }: CvTimelineItemProps) {
  return (
    <TimelineItem
      marker={
        ongoing ? (
          <CircleDotIcon className={`${markerClasses} text-jui-primary`} />
        ) : (
          <CircleIcon className={`${markerClasses} text-jui-fg/55`} />
        )
      }
      {...rest}
    />
  );
}
