// ─── App-wide constants ───────────────────────────────────────────────────────

export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const FREQ_OPTIONS = [
  { id: "daily",    label: "Every Day"   },
  { id: "custom",   label: "Select Days" },
  { id: "asneeded", label: "As Needed"   },
];

export const CATEGORY_OPTIONS = [
  "Prescription",
  "Blood Pressure",
  "Diabetes",
  "Cholesterol",
  "Supplement",
  "Pain Relief",
  "Other",
];

export const MED_ICONS = [
  "💊", "💉", "🌿", "🔴", "🔵",
  "🟡", "🟢", "⚪", "🟠", "🩺",
];

export const NAV_TABS = [
  { id: "home",     icon: "🏠", label: "Home"        },
  { id: "meds",     icon: "💊", label: "Medications" },
  { id: "schedule", icon: "📅", label: "Schedule"    },
  { id: "profile",  icon: "👤", label: "Profile"     },
];

export const STORAGE_KEYS = {
  USERS:   "medreminder_users_v1",
  SESSION: "medreminder_session_v1",
};
