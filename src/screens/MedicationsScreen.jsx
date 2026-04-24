import T from "../styles/tokens";
import { DAYS } from "../constants";
import { formatTime } from "../utils/timeHelpers";
import Btn from "../components/ui/Btn";
import { EmptyState } from "../components/ui/Feedback";

/**
 * Medications tab — full list with edit/delete actions.
 *
 * Props:
 *   meds      {MedRecord[]}
 *   onAdd     {() => void}
 *   onEdit    {(med: MedRecord) => void}
 *   onDelete  {(id: string) => void}
 */
export default function MedicationsScreen({ meds, onAdd, onEdit, onDelete }) {
  return (
    <div style={{ padding: "24px 20px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: T.text }}>
          My Medications
        </h1>
        <button
          onClick={onAdd}
          style={{
            background:   T.p,
            color:        "#fff",
            border:       "none",
            borderRadius: 12,
            padding:      "10px 16px",
            fontWeight:   800,
            fontSize:     14,
            cursor:       "pointer",
            display:      "flex",
            alignItems:   "center",
            gap:          6,
            fontFamily:   "inherit",
          }}
        >
          + Add
        </button>
      </div>

      {meds.length === 0 ? (
        <EmptyState
          icon="💊"
          title="No medications yet"
          sub="Tap '+ Add' to add your first medication."
          action="+ Add Medication"
          onAction={onAdd}
        />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {meds.map((med) => {
            const schedStr =
              med.frequency === "daily"    ? "Every day" :
              med.frequency === "asneeded" ? "As needed" :
              DAYS.filter((_, i) => (med.days || []).includes(i)).join(", ");

            const timesStr =
              med.frequency === "asneeded"
                ? ""
                : (med.times || []).map(formatTime).join(" · ");

            return (
              <div
                key={med.id}
                style={{
                  background:   T.card,
                  borderRadius: 18,
                  padding:      18,
                  boxShadow:    T.sh,
                  border:       `1px solid ${T.border}`,
                }}
              >
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  {/* Icon */}
                  <div
                    style={{
                      width:          54,
                      height:         54,
                      borderRadius:   16,
                      background:     T.pLight,
                      display:        "flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      fontSize:       28,
                      flexShrink:     0,
                    }}
                  >
                    {med.icon}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 17, color: T.text }}>{med.name}</div>
                    <div style={{ color: T.mid, fontSize: 14, marginTop: 1 }}>
                      {med.dosage} · {med.category}
                    </div>
                    <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
                      <span
                        style={{
                          background:   T.pLight,
                          color:        T.p,
                          padding:      "3px 10px",
                          borderRadius: 8,
                          fontSize:     12,
                          fontWeight:   700,
                        }}
                      >
                        📅 {schedStr}
                      </span>
                      {timesStr && (
                        <span
                          style={{
                            background:   T.tealL,
                            color:        T.teal,
                            padding:      "3px 10px",
                            borderRadius: 8,
                            fontSize:     12,
                            fontWeight:   700,
                          }}
                        >
                          ⏰ {timesStr}
                        </span>
                      )}
                    </div>
                    {med.instructions && (
                      <div style={{ color: T.mid, fontSize: 13, marginTop: 6, fontStyle: "italic" }}>
                        📝 {med.instructions}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div
                  style={{
                    display:      "flex",
                    gap:          10,
                    marginTop:    14,
                    borderTop:    `1px solid ${T.border}`,
                    paddingTop:   14,
                  }}
                >
                  <Btn label="✏️ Edit"   onClick={() => onEdit(med)}     outline color={T.p}   size="sm" />
                  <Btn label="🗑️ Delete" onClick={() => onDelete(med.id)} outline color={T.red} size="sm" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
