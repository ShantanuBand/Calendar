export function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Returns 0=Mon ... 6=Sun (calendar starts Monday like reference image)
export function getFirstDayOfWeek(year, month) {
  const jsDay = new Date(year, month, 1).getDay(); // 0=Sun
  return jsDay === 0 ? 6 : jsDay - 1;
}

export function isWeekendDay(year, month, day) {
  const d = new Date(year, month, day).getDay();
  return d === 0 || d === 6;
}

export function datesBetween(a, b) {
  const start = new Date(a.year, a.month, a.day);
  const end = new Date(b.year, b.month, b.day);
  if (start > end) return datesBetween(b, a);
  const keys = [];
  const cur = new Date(start);
  while (cur <= end) {
    keys.push(dateKey(cur.getFullYear(), cur.getMonth(), cur.getDate()));
    cur.setDate(cur.getDate() + 1);
  }
  return keys;
}

const SHORT_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export function formatDate(obj) {
  return `${obj.day} ${SHORT_MONTHS[obj.month]}`;
}

// Indian + universal holidays (month is 1-indexed key)
export const HOLIDAYS = {
  "1-1":  "New Year's Day",
  "1-26": "Republic Day",
  "3-8":  "International Women's Day",
  "4-14": "Dr. Ambedkar Jayanti",
  "5-1":  "Labour Day",
  "8-15": "Independence Day",
  "10-2": "Gandhi Jayanti",
  "10-24": "Dussehra",
  "11-1": "Diwali (approx)",
  "11-14": "Children's Day",
  "12-25": "Christmas",
  "12-31": "New Year's Eve",
};
