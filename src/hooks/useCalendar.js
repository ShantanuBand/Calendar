import { useState, useCallback, useEffect } from "react";
import {
  dateKey, getDaysInMonth, getFirstDayOfWeek,
  datesBetween, isWeekendDay, HOLIDAYS, formatDate,
} from "../utils/dateUtils";

function loadNotes() {
  try {
    const s = localStorage.getItem("wall_cal_notes_v1");
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}

function saveNotes(notes) {
  try { localStorage.setItem("wall_cal_notes_v1", JSON.stringify(notes)); } catch {}
}

export default function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [hovering, setHovering] = useState(null);
  const [notes, setNotes] = useState(loadNotes);

  useEffect(() => { saveNotes(notes); }, [notes]);

  const goNextMonth = useCallback(() => {
    setMonth((m) => { if (m === 11) { setYear((y) => y + 1); return 0; } return m + 1; });
    setHovering(null);
  }, []);

  const goPrevMonth = useCallback(() => {
    setMonth((m) => { if (m === 0) { setYear((y) => y - 1); return 11; } return m - 1; });
    setHovering(null);
  }, []);

  const handleDayClick = useCallback((day) => {
    const clicked = { year, month, day };
    if (!rangeStart || rangeEnd) {
      setRangeStart(clicked);
      setRangeEnd(null);
      setHovering(null);
    } else {
      const s = new Date(rangeStart.year, rangeStart.month, rangeStart.day);
      const e = new Date(clicked.year, clicked.month, clicked.day);
      if (e < s) { setRangeEnd(rangeStart); setRangeStart(clicked); }
      else { setRangeEnd(clicked); }
      setHovering(null);
    }
  }, [year, month, rangeStart, rangeEnd]);

  const clearSelection = useCallback(() => {
    setRangeStart(null); setRangeEnd(null); setHovering(null);
  }, []);

  const addNote = useCallback((text) => {
    let dateRange = null;
    if (rangeStart && rangeEnd) {
      dateRange = datesBetween(rangeStart, rangeEnd);
    } else if (rangeStart) {
      dateRange = [dateKey(rangeStart.year, rangeStart.month, rangeStart.day)];
    }
    const note = {
      id: Date.now(),
      text,
      dates: dateRange,
      label: rangeStart && rangeEnd
        ? `${formatDate(rangeStart)} – ${formatDate(rangeEnd)}`
        : rangeStart ? formatDate(rangeStart) : "general",
    };
    setNotes((n) => [note, ...n]);
  }, [rangeStart, rangeEnd]);

  const deleteNote = useCallback((id) => {
    setNotes((n) => n.filter((note) => note.id !== id));
  }, []);

  const getDayState = useCallback((day) => {
    const todayKey = dateKey(today.getFullYear(), today.getMonth(), today.getDate());
    const key = dateKey(year, month, day);
    const hk = `${month + 1}-${day}`;
    const isToday = key === todayKey;
    const weekend = isWeekendDay(year, month, day);
    const holiday = HOLIDAYS[hk];

    const startKey = rangeStart ? dateKey(rangeStart.year, rangeStart.month, rangeStart.day) : null;
    const endKey = rangeEnd ? dateKey(rangeEnd.year, rangeEnd.month, rangeEnd.day) : null;

    let inRange = false;
    if (rangeStart && rangeEnd) {
      inRange = datesBetween(rangeStart, rangeEnd).includes(key);
    } else if (rangeStart && hovering && !rangeEnd) {
      const hoverObj = { year, month, day: hovering };
      inRange = datesBetween(rangeStart, hoverObj).includes(key);
    }

    const hasNote = notes.some((n) => n.dates && n.dates.includes(key));

    return {
      isToday,
      isStart: key === startKey,
      isEnd: key === endKey,
      isInRange: inRange && key !== startKey && key !== endKey,
      isWeekend: weekend,
      isHoliday: !!holiday,
      holidayName: holiday,
      hasNote,
    };
  }, [year, month, rangeStart, rangeEnd, hovering, notes, today]);

  const formatRange = useCallback(() => {
    if (rangeStart && rangeEnd) return `${formatDate(rangeStart)} – ${formatDate(rangeEnd)}`;
    if (rangeStart) return formatDate(rangeStart);
    return null;
  }, [rangeStart, rangeEnd]);

  return {
    year, month, setYear, setMonth,
    rangeStart, rangeEnd, hovering, setHovering,
    notes,
    handleDayClick, clearSelection,
    addNote, deleteNote,
    getDayState,
    getDaysInMonth,
    getFirstDayOfWeek,
    goNextMonth, goPrevMonth,
    formatRange,
  };
}
