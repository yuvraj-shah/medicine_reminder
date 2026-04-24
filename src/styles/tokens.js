// ─── Design tokens ────────────────────────────────────────────────────────────
// Single source of truth for all colours, shadows and radii.

const T = {
  // Backgrounds
  bg:     "#F8FAFF",
  card:   "#FFFFFF",

  // Primary (blue)
  p:      "#1A56DB",
  pLight: "#EBF2FF",
  pDark:  "#1240A8",

  // Teal / success
  teal:  "#047857",
  tealL: "#ECFDF5",

  // Amber / warning
  amber:  "#B45309",
  amberL: "#FFFBEB",

  // Red / danger
  red:  "#C81E1E",
  redL: "#FEF2F2",

  // Text scale
  text:   "#111827",
  mid:    "#4B5563",
  light:  "#9CA3AF",

  // Borders & shadows
  border: "#E5E7EB",
  sh:     "0 1px 8px rgba(26,86,219,0.07)",
  shMd:   "0 4px 24px rgba(26,86,219,0.13)",
};

export default T;
