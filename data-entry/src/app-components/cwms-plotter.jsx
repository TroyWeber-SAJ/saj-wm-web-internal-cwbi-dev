import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

import { CWMSPlot } from "@usace-watermanagement/groundwork-water";

const cda = import.meta.env.VITE_CDA_API;

dayjs.extend(utc);
dayjs.extend(timezone);

export default function CwmsPlotter({ props }) {
  const TZ = "America/Chicago";

  // Get "now" in America/Chicago
  const now = dayjs().tz(TZ);

  // Snap back to the current hour: minutes/seconds/millis = 0
  const endDate = now.minute(0).second(0).millisecond(0);

  // Begin date is 24 hours before endDate
  const beginDate = endDate.subtract(props.subtractNumber, props.subtractUnit);

  // Format like 2021-06-10T13:00:00-06:00 (date + time + offset)
  const endDateStr = endDate.format("YYYY-MM-DDTHH:mm:ssZ");
  const beginDateStr = beginDate.format("YYYY-MM-DDTHH:mm:ssZ");

  return (
    <CWMSPlot
      timeSeries={props.timeSeries}
      locationLevels={props.locationLevels}
      layoutOptions={{ height: 500 }}
      unit={props.unit}
      office={props.office}
      begin={beginDateStr}
      end={endDateStr}
      timezone={TZ}
      cdaUrl={cda}
    />
  );
}
