// ─── Time / date helpers ──────────────────────────────────────────────────────

/**
 * Convert a 24-hour "HH:MM" string to a human-readable "H:MM AM/PM" label.
 * @param {string} time24  e.g. "08:00" or "13:30"
 * @returns {string}        e.g. "8:00 AM" or "1:30 PM"
 */
export const formatTime = (time24) => {
  const [h, m] = time24.split(":");
  const hr = parseInt(h, 10);
  const displayHr = hr > 12 ? hr - 12 : hr === 0 ? 12 : hr;
  return `${displayHr}:${m.padStart(2, "0")} ${hr >= 12 ? "PM" : "AM"}`;
};

/**
 * Return the current greeting based on the hour.
 * @returns {"morning"|"afternoon"|"evening"}
 */
export const getGreeting = () => {
  const hr = new Date().getHours();
  if (hr < 12) return "morning";
  if (hr < 17) return "afternoon";
  return "evening";
};
