import T from "../styles/tokens";
import { DAYS } from "../constants";
import { formatTime } from "../utils/timeHelpers";
import { EmptyState } from "../components/ui/Feedback";

/**
 * Schedule tab — weekly grid showing which meds fall on each day.
 *
 * Props:
 *   meds    {MedRecord[]}
 *   onAddMed {() => void}
 */
export default function ScheduleScreen({ meds, onAddMed }) {
  const todayIndex = new Date().getDay();

  return (
    <div style={{ padding: "24px 20px" }}>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: T.text, marginBottom: 20 }}>
        Weekly Schedule
      </h1>

      {meds.length === 0 ? (
        <EmptyState
          icon="📅"
          title="No schedule yet"
          sub="Add medications to see them here."
          action="+ Add Medication"
          onAction={onAddMed}
        />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {DAYS.map((day, dayIdx) => {
            const dayMeds = meds.filter(
              (m) =>
                m.frequency === "daily" ||
                (m.frequency === "custom" && (m.days || []).includes(dayIdx))
            );
            if (dayMeds.length === 0) return null;

            const isToday = todayIndex === dayIdx;

            return (
              <div key={day}>
                {/* Day label row */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div
                    style={{
                      width:          36,
                      height:         36,
                      borderRadius:   10,
                      background:     isToday ? T.p    : T.bg,
                      color:          isToday ? "#fff" : T.mid,
                      display:        "flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      fontWeight:     800,
                      fontSize:       14,
                      border:         isToday ? "none" : `1px solid ${T.border}`,
                    }}
                  >
                    {day}
                  </div>
                  {isToday && (
                    <span style={{ fontSize: 12, fontWeight: 700, color: T.p }}>Today</span>
                  )}
                </div>

                {/* Med cards under this day */}
                <div
                  style={{
                    display:        "flex",
                    flexDirection:  "column",
                    gap:            8,
                    paddingLeft:    8,
                    borderLeft:     `3px solid ${isToday ? T.p : T.border}`,
                  }}
                >
                  {dayMeds.map((m) => (
                    <div
                      key={m.id}
                      style={{ background: T.card, borderRadius: 12, padding: "12px 14px", boxShadow: T.sh }}
                    >
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <span style={{ fontSize: 22 }}>{m.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: 15, color: T.text }}>
                            {m.name}{" "}
                            <span style={{ color: T.mid, fontWeight: 500 }}>{m.dosage}</span>
                          </div>
                          <div style={{ color: T.p, fontSize: 13, fontWeight: 600, marginTop: 2 }}>
                            {m.frequency === "asneeded"
                              ? "As needed"
                              : (m.times || []).map(formatTime).join(", ")}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
