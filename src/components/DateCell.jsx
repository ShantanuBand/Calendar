export default function DateCell({ day, month, year, dayState, onClick, onMouseEnter, onMouseLeave }) {
  const { isToday, isStart, isEnd, isInRange, isWeekend, isHoliday, hasNote, holidayName } = dayState;

  const classes = [
    "day-cell",
    isToday ? "today" : "",
    isStart ? "range-start" : "",
    isEnd ? "range-end" : "",
    isInRange ? "in-range" : "",
    isWeekend ? "weekend" : "",
    isHoliday ? "holiday" : "",
    hasNote ? "has-note" : "",
  ].filter(Boolean).join(" ");

  return (
    <div
      className={classes}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      title={isHoliday ? holidayName : undefined}
    >
      <span className="day-num">{day}</span>
      {hasNote && <span className="note-dot" aria-hidden="true" />}
      {isHoliday && <span className="holiday-dot" aria-hidden="true" />}
    </div>
  );
}
