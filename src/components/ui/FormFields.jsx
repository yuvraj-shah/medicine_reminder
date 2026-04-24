import T from "../../styles/tokens";

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background:   T.card,
        borderRadius: 18,
        padding:      18,
        boxShadow:    T.sh,
        border:       `1px solid ${T.border}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, value, onChange, placeholder, type = "text", error }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display:       "block",
            fontSize:      13,
            fontWeight:    700,
            color:         T.mid,
            marginBottom:  5,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width:        "100%",
          padding:      "13px 16px",
          borderRadius: 12,
          border:       `1.5px solid ${error ? T.red : T.border}`,
          fontSize:     16,
          color:        T.text,
          background:   "#fff",
          outline:      "none",
          transition:   "border-color 0.2s",
          fontFamily:   "inherit",
        }}
        onFocus={(e) => (e.target.style.borderColor = T.p)}
        onBlur={(e)  => (e.target.style.borderColor = error ? T.red : T.border)}
      />
      {error && (
        <p style={{ color: T.red, fontSize: 12, marginTop: 4 }}>{error}</p>
      )}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display:       "block",
            fontSize:      13,
            fontWeight:    700,
            color:         T.mid,
            marginBottom:  5,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width:        "100%",
          padding:      "13px 16px",
          borderRadius: 12,
          border:       `1.5px solid ${T.border}`,
          fontSize:     16,
          color:        T.text,
          background:   "#fff",
          appearance:   "none",
          cursor:       "pointer",
          fontFamily:   "inherit",
        }}
      >
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}
