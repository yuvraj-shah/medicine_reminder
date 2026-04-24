// ─── useTodaySchedule ────────────────────────────────────────────────────────
// Derives today's ordered list of doses from the user's medication list and
// the persisted dose log, and exposes take / skip actions.

import { useState, useCallback } from "react";
import { saveTodayLog, loadTodayLog } from "../utils/storage";
import { formatTime } from "../utils/timeHelpers";

/**
 * @param {UserRecord} user
 * @returns {{
 *   todayDoses: DoseItem[],
 *   todayLog: object,
 *   handleTake: (id: string) => void,
 *   handleSkip: (id: string) => void,
 * }}
 */
export function useTodaySchedule(user) {
  const [todayLog, setTodayLog] = useState(() => loadTodayLog(user.email));

  const persistLog = useCallback(
    (log) => {
      setTodayLog(log);
      saveTodayLog(user.email, log);
    },
    [user.email]
  );

  const handleTake = useCallback(
    (doseId) => persistLog({ ...todayLog, [doseId]: "taken" }),
    [todayLog, persistLog]
  );

  const handleSkip = useCallback(
    (doseId) => persistLog({ ...todayLog, [doseId]: "skipped" }),
    [todayLog, persistLog]
  );

  // Build the sorted dose list for today
  const todayDoses = buildTodayDoses(user.meds || [], todayLog);

  return { todayDoses, todayLog, handleTake, handleSkip };
}

// ─── helpers ─────────────────────────────────────────────────────────────────

function buildTodayDoses(meds, log) {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const doses = [];

  meds.forEach((med) => {
    if (med.frequency === "asneeded") return;

    const activeDays =
      med.frequency === "daily" ? [0, 1, 2, 3, 4, 5, 6] : med.days || [];

    if (!activeDays.includes(dayOfWeek)) return;

    (med.times || []).forEach((t, i) => {
      const id = `${med.id}_${t}_${i}`;
      const [h, m] = t.split(":");
      const doseTime = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        parseInt(h, 10),
        parseInt(m, 10)
      );

      const logEntry = log[id];
      let status = "upcoming";
      if (logEntry) status = logEntry;
      else if (doseTime <= now) status = "due";

      doses.push({
        id,
        medId:        med.id,
        name:         med.name,
        dosage:       med.dosage,
        icon:         med.icon,
        time:         t,
        displayTime:  formatTime(t),
        instructions: med.instructions,
        status,
      });
    });
  });

  return doses.sort((a, b) => a.time.localeCompare(b.time));
}
