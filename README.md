# 💊 MedReminder+

A mobile-first medication management app built with React + Vite.  
No backend required — all data is stored locally in the browser via `localStorage`.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
medreminder/
├── index.html                        # Vite HTML entry
├── vite.config.js                    # Vite config
├── package.json
│
└── src/
    ├── main.jsx                      # React DOM mount
    ├── App.jsx                       # Session bootstrap + auth gate
    │
    ├── constants/
    │   └── index.js                  # DAYS, FREQ_OPTIONS, CATEGORY_OPTIONS,
    │                                 # MED_ICONS, NAV_TABS, STORAGE_KEYS
    │
    ├── styles/
    │   ├── tokens.js                 # Design tokens (colours, shadows, radii)
    │   └── global.js                 # Global CSS string (fonts, resets, keyframes)
    │
    ├── utils/
    │   ├── storage.js                # All localStorage read/write helpers
    │   └── timeHelpers.js            # formatTime(), getGreeting()
    │
    ├── hooks/
    │   ├── useTodaySchedule.js       # Derives today's dose list + take/skip actions
    │   ├── useUserData.js            # User state + addMed / updateMed / deleteMed
    │   └── useToast.js               # Lightweight toast queue with auto-dismiss
    │
    ├── components/
    │   ├── ui/
    │   │   ├── Btn.jsx               # Reusable button
    │   │   ├── FormFields.jsx        # Card, Input, Select
    │   │   ├── Feedback.jsx          # Toast, EmptyState, DeleteConfirmModal
    │   │   └── TodayDoseCard.jsx     # Single dose row (Take / Skip / status badge)
    │   │
    │   └── layout/
    │       ├── BottomNav.jsx         # Fixed bottom tab bar
    │       └── AppShell.jsx          # Authenticated shell (wires everything together)
    │
    └── screens/
        ├── AuthScreen.jsx            # Sign-in / Create-account
        ├── MedFormScreen.jsx         # 3-step Add / Edit medication form
        ├── HomeScreen.jsx            # Today's doses dashboard
        ├── MedicationsScreen.jsx     # Full med list with edit/delete
        ├── ScheduleScreen.jsx        # Weekly calendar view
        └── ProfileScreen.jsx         # User stats + sign-out
```

---

## 🗂️ Layer Responsibilities

| Layer          | What lives here                                      |
|----------------|------------------------------------------------------|
| `constants/`   | Pure data — no logic, no imports                     |
| `styles/`      | Design tokens and global CSS — no React              |
| `utils/`       | Pure functions — no React hooks                      |
| `hooks/`       | Stateful logic — no JSX                              |
| `components/`  | Reusable UI pieces — receive all data via props      |
| `screens/`     | Full-page views — composed from components           |
| `AppShell`     | Wires hooks → screens; owns navigation & modal state |
| `App.jsx`      | Session check only; renders Auth or AppShell         |

---

## ✨ Features

- **Auth** — Sign up / sign in with email + password (localStorage)
- **Add medications** — 3-step form: info → schedule → details
- **Custom schedules** — every day, select specific days, or as-needed
- **Multiple reminder times** — up to 6 times per medication
- **Today's dashboard** — live adherence %, due-now alerts, take/skip actions
- **Weekly schedule** — see all meds by day of the week
- **Edit & delete** — full medication management with confirmation modal
- **Persistent session** — stays logged in across page refreshes

---

## 🔒 Data & Privacy

All data is stored exclusively in the user's browser (`localStorage`).  
Nothing is sent to any server. Clearing browser storage will remove all data.

> ⚕️ This app is not a substitute for professional medical advice.
