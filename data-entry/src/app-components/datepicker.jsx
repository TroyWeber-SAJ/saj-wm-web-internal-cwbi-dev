// import { useState } from "react";
import DateTimePicker from "react-tailwindcss-datetimepicker";
import "react-tailwindcss-datetimepicker/style.css";
import { snapToHour } from "../helper";

const locale = {
  format: "MM-dd-yyyy HH:mm", // See: https://date-fns.org/v2.16.1/docs/format
  sundayFirst: false,
  days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "So"],
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  fromDate: "From Date",
  toDate: "To Date",
  selectingFrom: "Selecting From",
  selectingTo: "Selecting To",
  minDate: "Min Date",
  maxDate: "Max Date",
  close: "Close",
  apply: "Apply",
  cancel: "Cancel",
};

export default function UtcDatePicker({ rangeUtc, onChangeRangeUtc }) {
  const nowLocal = new Date();
  const maxLocal = new Date(nowLocal.getTime() + 4 * 60 * 60 * 1000); // now + 4h

  rangeUtc = {
    start:
      rangeUtc.start.getMinutes() !== 0
        ? snapToHour(rangeUtc.start)
        : rangeUtc.start,
    end:
      rangeUtc.end.getMinutes() !== 0 ? snapToHour(rangeUtc.end) : rangeUtc.end,
  };

  const handleApply = (startLocal, endLocal) => {
    const clampedEnd = endLocal && endLocal > maxLocal ? maxLocal : endLocal;

    const startUtc = snapToHour(startLocal) ? snapToHour(startLocal) : null;
    const endUtc = snapToHour(clampedEnd) ? snapToHour(clampedEnd) : null;

    // setRangeUtc({ start: startUtc, end: endUtc });
    onChangeRangeUtc({ start: startUtc, end: endUtc });
  };

  const startLocalForPicker = rangeUtc.start ? rangeUtc.start : nowLocal;
  const endLocalForPicker = rangeUtc.end ? rangeUtc.end : nowLocal;

  return (
    <div className='max-w-xl space-y-1'>
      <label className='block text-sm font-medium text-gray-700'>
        Range (max 4 hours into the future)
      </label>

      <DateTimePicker
        start={startLocalForPicker}
        end={endLocalForPicker}
        maxDate={maxLocal}
        applyCallback={handleApply}
        locale={locale}
        ranges={{
          "Last 4 Hours": [
            snapToHour(new Date(nowLocal.getTime() - 4 * 60 * 60 * 1000)),
            snapToHour(nowLocal),
          ],
        }}
      >
        <button
          type='button'
          className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-left text-sm shadow-sm'
        >
          {rangeUtc.start && rangeUtc.end
            ? `${rangeUtc.start.toLocaleString()} to ${rangeUtc.end.toLocaleString()}`
            : "Select date & time range"}
        </button>
      </DateTimePicker>

      <p className='text-xs text-gray-500'>
        Times are rounded down to the nearest hour.
      </p>
      <p className='text-xs text-gray-500'>
        Start: {rangeUtc.start.toISOString()} | End:
        {rangeUtc.end.toISOString()}
      </p>
    </div>
  );
}
