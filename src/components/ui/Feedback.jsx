import T from "../../styles/tokens";
import Btn from "./Btn";

// ─── Toast ────────────────────────────────────────────────────────────────────
/**
 * Floating feedback pill shown at the bottom of the screen.
 * type: "success" | "warn"
 */
export function Toast({ msg, type = "success" }) {
  return (
    <div
      className="pop"
      style={{
        position:    "fixed",
        bottom:      88,
        left:        "50%",
        transform:   "translateX(-50%)",
        background:  type === "success" ? T.teal : T.red,
        color:       "#fff",
        padding:     "13px 24px",
        borderRadius: 14,
        fontWeight:  700,
        fontSize:    15,
        zIndex:      9999,
        boxShadow:   T.shMd,
        whiteSpace:  "nowrap",
        display:     "flex",
        alignItems:  "center",
        gap:         8,
      }}
    >
      {type === "success" ? "✅" : "⚠️"} {msg}
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, sub, action, onAction }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 24px" }}>
      <div style={{ fontSize: 56, marginBottom: 12 }}>{icon}</div>
      <h3 style={{ fontSize: 20, fontWeight: 800, color: T.text, marginBottom: 6 }}>{title}</h3>
      <p style={{ color: T.mid, fontSize: 15, marginBottom: 24, lineHeight: 1.6 }}>{sub}</p>
      {action && <Btn label={action} onClick={onAction} color={T.p} />}
    </div>
  );
}

// ─── DeleteConfirmModal ───────────────────────────────────────────────────────
export function DeleteConfirmModal({ medName, onConfirm, onCancel }) {
  return (
    <div
      style={{
        position:       "fixed",
        inset:          0,
        background:     "rgba(17,24,39,0.5)",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        zIndex:         500,
        padding:        24,
      }}
    >
      <div
        className="pop"
        style={{
          background:   T.card,
          borderRadius: 22,
          padding:      28,
          width:        "100%",
          maxWidth:     380,
          boxShadow:    T.shMd,
        }}
      >
        <div style={{ fontSize: 48, textAlign: "center", marginBottom: 12 }}>⚠️</div>
        <h3 style={{ fontSize: 20, fontWeight: 900, color: T.text, textAlign: "center", marginBottom: 8 }}>
          Remove Medication?
        </h3>
        <p style={{ color: T.mid, textAlign: "center", fontSize: 15, marginBottom: 24, lineHeight: 1.5 }}>
          This will delete <strong>"{medName}"</strong> and all its reminders.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Btn label="Cancel" onClick={onCancel} outline color={T.mid} full />
          <Btn label="Remove" onClick={onConfirm} color={T.red}        full />
        </div>
      </div>
    </div>
  );
}
