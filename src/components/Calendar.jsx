import { useState, useCallback } from "react";
import useCalendar from "../hooks/useCalendar";
import DateCell from "./DateCell";
import NotesPanel from "./NotesPanel";
import HeroPanel from "./HeroPanel";
import "../styles/calendar.css";

export default function Calendar() {
  const {
    year, month, setYear, setMonth,
    rangeStart, rangeEnd,
    notes, hovering, setHovering,
    handleDayClick, clearSelection,
    addNote, deleteNote,
    getDayState, getDaysInMonth, getFirstDayOfWeek,
    goNextMonth, goPrevMonth,
    formatRange,
  } = useCalendar();

  const [darkMode, setDarkMode] = useState(false);
  const [animDir, setAnimDir] = useState(null);

  const navigate = (dir) => {
    setAnimDir(dir);
    setTimeout(() => setAnimDir(null), 320);
    if (dir === "next") goNextMonth();
    else goPrevMonth();
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month);
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  return (
    <div className={`cal-root${darkMode ? " dark" : ""}`}>
      <div className="cal-card">
        {/* Spiral binding */}
        <div className="binding">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="ring" />
          ))}
        </div>

        <div className="cal-body">
          {/* Hero Image Panel */}
          <HeroPanel month={month} year={year} darkMode={darkMode} />

          {/* Bottom section: notes + grid */}
          <div className="cal-bottom">
            {/* Notes column */}
            <NotesPanel
              notes={notes}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              formatRange={formatRange}
              addNote={addNote}
              deleteNote={deleteNote}
            />

            {/* Calendar grid */}
            <div className="cal-grid-wrap">
              <div className="cal-nav">
                <button className="nav-arrow" onClick={() => navigate("prev")} aria-label="Previous month">
                  &#8249;
                </button>
                <div className="cal-month-label">
                  <span className="cal-year-small">{year}</span>
                  <span className="cal-month-name">{MONTHS[month]}</span>
                </div>
                <button className="nav-arrow" onClick={() => navigate("next")} aria-label="Next month">
                  &#8250;
                </button>
              </div>

              <div className={`cal-grid-inner${animDir ? ` anim-${animDir}` : ""}`}>
                {/* Day headers */}
                <div className="dow-row">
                  {DAYS.map((d) => (
                    <div key={d} className={`dow-cell${d === "SUN" ? " sunday" : d === "SAT" ? " saturday" : ""}`}>
                      {d}
                    </div>
                  ))}
                </div>

                {/* Day cells */}
                <div className="days-grid">
                  {Array.from({ length: totalCells }).map((_, i) => {
                    const dayNum = i - firstDay + 1;
                    const isCurrentMonth = dayNum >= 1 && dayNum <= daysInMonth;
                    if (!isCurrentMonth) {
                      const prevOrNext = dayNum < 1
                        ? new Date(year, month, dayNum).getDate()
                        : dayNum - daysInMonth;
                      return (
                        <div key={i} className="day-cell ghost">
                          {dayNum < 1
                            ? new Date(year, month, dayNum).getDate()
                            : new Date(year, month + 1, dayNum - daysInMonth).getDate()}
                        </div>
                      );
                    }
                    const state = getDayState(dayNum);
                    return (
                      <DateCell
                        key={i}
                        day={dayNum}
                        month={month}
                        year={year}
                        dayState={state}
                        onClick={() => handleDayClick(dayNum)}
                        onMouseEnter={() => rangeStart && !rangeEnd && setHovering(dayNum)}
                        onMouseLeave={() => setHovering(null)}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Controls below grid */}
              <div className="grid-footer">
                <button className="clear-btn" onClick={clearSelection}>
                  clear selection
                </button>
                <button
                  className="theme-btn"
                  onClick={() => setDarkMode((d) => !d)}
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? "☀ light" : "☾ dark"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MONTHS = [
  "JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE",
  "JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER",
];
const DAYS = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
