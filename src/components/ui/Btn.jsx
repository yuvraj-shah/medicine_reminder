import T from "../../styles/tokens";

/**
 * Primary button used throughout the app.
 *
 * Props:
 *   label    {string}
 *   onClick  {() => void}
 *   color    {string}   – background (or border when outline=true)
 *   outline  {boolean}
 *   size     {"sm"|"md"|"lg"}
 *   disabled {boolean}
 *   full     {boolean}  – width: 100%
 *   icon     {string}   – emoji placed before label
 */
export default function Btn({
  label,
  onClick,
  color = T.p,
  outline = false,
  size = "md",
  disabled = false,
  full = false,
  icon,
}) {
  const padding   = size === "sm" ? "9px 18px"  : size === "lg" ? "15px 28px" : "12px 22px";
  const fontSize  = size === "sm" ? 13           : size === "lg" ? 17          : 15;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding,
        fontSize,
        fontWeight:      700,
        borderRadius:    12,
        cursor:          disabled ? "default" : "pointer",
        border:          outline ? `2px solid ${color}` : "none",
        background:      disabled ? "#E5E7EB" : outline ? "transparent" : color,
        color:           disabled ? T.light   : outline ? color          : "#fff",
        width:           full ? "100%" : "auto",
        display:         "inline-flex",
        alignItems:      "center",
        gap:             7,
        justifyContent:  "center",
        transition:      "opacity 0.15s, transform 0.1s",
        opacity:         disabled ? 0.6 : 1,
        fontFamily:      "inherit",
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; }}
      onMouseUp={(e)   => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      {icon && <span style={{ fontSize: fontSize + 2 }}>{icon}</span>}
      {label}
    </button>
  );
}
