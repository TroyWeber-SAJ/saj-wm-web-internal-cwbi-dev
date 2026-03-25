import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { CWMSTable } from "@usace-watermanagement/groundwork-water";

dayjs.extend(utc);
dayjs.extend(timezone);

const cda = import.meta.env.VITE_CDA_API;

export default function CwmsTabulate({ props }) {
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
    <CWMSTable
      begin={beginDateStr}
      end={endDateStr}
      office={props.office}
      timeseriesParams={props.timeseriesParams}
      missingString={props.missingString}
      sortAscending={props.sortAscending}
      cdaUrl={cda}
      timezone={TZ}
      tableOptions={{
        overflow: true,
        stickyHeader: true,
        overflowHeight: "h-[45vh]",
        bleed: true,
        dense: true,
        className: "mt-4",
        grid: true,
        striped: true,
      }}
    />
  );
}
