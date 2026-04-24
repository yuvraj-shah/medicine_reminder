import T from "../../styles/tokens";

const STATUS_CONFIG = {
  taken:    { border: T.teal,   bg: T.tealL,   badgeColor: "#fff",   badgeBg: T.teal,   label: "✅ Taken"    },
  skipped:  { border: T.amber,  bg: T.amberL,  badgeColor: T.amber,  badgeBg: T.amberL, label: "⏭ Skipped"  },
  missed:   { border: T.red,    bg: T.redL,    badgeColor: T.red,    badgeBg: T.redL,   label: "❌ Missed"   },
  due:      { border: T.p,      bg: T.pLight,  badgeColor: "#fff",   badgeBg: T.p,      label: "⏰ Due"      },
  upcoming: { border: T.border, bg: T.card,    badgeColor: T.mid,    badgeBg: T.bg,     label: "⌛ Later"    },
};

/**
 * Renders a single dose entry with Take / Skip actions when the dose is due.
 */
export default function TodayDoseCard({ dose, onTake, onSkip }) {
  const sc  = STATUS_CONFIG[dose.status] ?? STATUS_CONFIG.upcoming;
  const done = dose.status === "taken" || dose.status === "skipped" || dose.status === "missed";

  return (
    <div
      style={{
        background:   sc.bg,
        borderRadius: 16,
        padding:      16,
        border:       `1.5px solid ${sc.border}33`,
        marginBottom: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {/* Icon bubble */}
        <div
          style={{
            width:          50,
            height:         50,
            borderRadius:   14,
            background:     "#fff",
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            fontSize:       26,
            flexShrink:     0,
            boxShadow:      T.sh,
          }}
        >
          {dose.icon}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: T.text }}>{dose.name}</div>
          <div style={{ color: T.mid, fontSize: 13, marginTop: 1 }}>
            {dose.dosage} · {dose.displayTime}
          </div>
          {dose.instructions && (
            <div style={{ color: T.p, fontSize: 12, fontWeight: 600, marginTop: 3 }}>
              📝 {dose.instructions}
            </div>
          )}
        </div>

        {/* Action / badge */}
        <div>
          {done ? (
            <span
              style={{
                background:   sc.badgeBg,
                color:        sc.badgeColor,
                padding:      "5px 12px",
                borderRadius: 20,
                fontSize:     12,
                fontWeight:   800,
              }}
            >
              {sc.label}
            </span>
          ) : dose.status === "due" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <button
                onClick={() => onTake(dose.id)}
                style={{
                  background:   T.teal,
                  color:        "#fff",
                  border:       "none",
                  borderRadius: 10,
                  padding:      "8px 16px",
                  fontWeight:   800,
                  fontSize:     14,
                  cursor:       "pointer",
                  fontFamily:   "inherit",
                }}
              >
                ✓ Take
              </button>
              <button
                onClick={() => onSkip(dose.id)}
                style={{
                  background:   "none",
                  color:        T.mid,
                  border:       `1px solid ${T.border}`,
                  borderRadius: 10,
                  padding:      "6px 12px",
                  fontWeight:   600,
                  fontSize:     12,
                  cursor:       "pointer",
                  fontFamily:   "inherit",
                }}
              >
                Skip
              </button>
            </div>
          ) : (
            <span style={{ color: T.light, fontSize: 12, fontWeight: 600 }}>
              {dose.displayTime}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
