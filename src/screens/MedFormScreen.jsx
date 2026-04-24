import { useState } from "react";
import T from "../styles/tokens";
import { DAYS, FREQ_OPTIONS, CATEGORY_OPTIONS, MED_ICONS } from "../constants";
import { formatTime } from "../utils/timeHelpers";
import { Input, Select } from "../components/ui/FormFields";
import Btn from "../components/ui/Btn";

const STEPS = ["Medication Info", "Schedule", "Details"];

const BLANK_FORM = {
  name:        "",
  dosage:      "",
  category:    "Prescription",
  icon:        "💊",
  frequency:   "daily",
  days:        [0, 1, 2, 3, 4, 5, 6],
  times:       ["08:00"],
  instructions: "",
  startDate:   new Date().toISOString().split("T")[0],
  notes:       "",
};

/**
 * 3-step guided form for adding or editing a medication.
 *
 * Props:
 *   existing  {MedRecord|null}  – prefills form when editing
 *   onSave    {(med: MedRecord) => void}
 *   onBack    {() => void}
 */
export default function MedFormScreen({ existing, onSave, onBack }) {
  const [form,   setForm]   = useState(existing ?? BLANK_FORM);
  const [step,   setStep]   = useState(0);
  const [errors, setErrors] = useState({});

  const up = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  // ── Day toggle ──────────────────────────────────────────────────────────────
  const toggleDay = (d) => {
    const days = form.days.includes(d)
      ? form.days.filter((x) => x !== d)
      : [...form.days, d].sort((a, b) => a - b);
    up("days", days);
  };

  // ── Time management ─────────────────────────────────────────────────────────
  const addTime    = ()      => { if (form.times.length < 6) up("times", [...form.times, "12:00"]); };
  const removeTime = (i)     => { if (form.times.length > 1) up("times", form.times.filter((_, idx) => idx !== i)); };
  const updateTime = (i, v)  => up("times", form.times.map((t, idx) => (idx === i ? v : t)));

  // ── Per-step validation ─────────────────────────────────────────────────────
  const validateStep = () => {
    if (step === 0) {
      const e = {};
      if (!form.name.trim())   e.name   = "Medication name is required";
      if (!form.dosage.trim()) e.dosage = "Dosage is required";
      setErrors(e);
      return !Object.keys(e).length;
    }
    if (step === 1 && form.frequency === "custom" && form.days.length === 0) {
      setErrors({ days: "Select at least one day" });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      onSave({ ...form, id: existing?.id ?? Date.now().toString() });
    }
  };

  // ── Schedule summary string ─────────────────────────────────────────────────
  const schedSummary =
    form.frequency === "daily"    ? "Every day"  :
    form.frequency === "asneeded" ? "As needed"  :
    DAYS.filter((_, i) => form.days.includes(i)).join(", ");

  const timesSummary =
    form.frequency === "asneeded"
      ? "When needed"
      : form.times.map(formatTime).join(", ");

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: T.bg }}>
      {/* Header */}
      <div
        style={{
          background:   T.card,
          borderBottom: `1px solid ${T.border}`,
          padding:      "16px 20px",
          display:      "flex",
          alignItems:   "center",
          gap:          14,
          position:     "sticky",
          top:          0,
          zIndex:       10,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background:   T.pLight,
            border:       "none",
            borderRadius: 10,
            padding:      "8px 12px",
            cursor:       "pointer",
            fontWeight:   700,
            color:        T.p,
            fontSize:     14,
            fontFamily:   "inherit",
          }}
        >
          ← Back
        </button>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 800, color: T.text }}>
            {existing ? "Edit Medication" : "Add Medication"}
          </h2>
          <p style={{ fontSize: 12, color: T.mid }}>
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ display: "flex", gap: 6, padding: "14px 20px 0" }}>
        {STEPS.map((_, i) => (
          <div
            key={i}
            style={{
              flex:       1,
              height:     5,
              borderRadius: 3,
              background: i <= step ? T.p : T.border,
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      <div className="fadeUp" style={{ padding: "20px 20px 100px" }}>

        {/* ── STEP 0: Basic info ── */}
        {step === 0 && (
          <div>
            {/* Icon picker */}
            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  display: "block", fontSize: 13, fontWeight: 700,
                  color: T.mid, marginBottom: 8,
                  textTransform: "uppercase", letterSpacing: "0.05em",
                }}
              >
                Choose Icon
              </label>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {MED_ICONS.map((ic) => (
                  <button
                    key={ic}
                    onClick={() => up("icon", ic)}
                    style={{
                      width:        46,
                      height:       46,
                      borderRadius: 12,
                      border:       `2px solid ${form.icon === ic ? T.p : T.border}`,
                      background:   form.icon === ic ? T.pLight : T.card,
                      fontSize:     24,
                      cursor:       "pointer",
                      transition:   "all 0.15s",
                      fontFamily:   "inherit",
                    }}
                  >
                    {ic}
                  </button>
                ))}
              </div>
            </div>

            <Input label="Medication Name *" value={form.name}    onChange={(v) => up("name", v)}    placeholder="e.g. Metformin"          error={errors.name}   />
            <Input label="Dosage *"          value={form.dosage}  onChange={(v) => up("dosage", v)}  placeholder="e.g. 500 mg, 10 units"  error={errors.dosage} />
            <Select label="Category" value={form.category} onChange={(v) => up("category", v)} options={CATEGORY_OPTIONS} />
          </div>
        )}

        {/* ── STEP 1: Schedule ── */}
        {step === 1 && (
          <div>
            {/* Frequency selector */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: T.mid, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Frequency
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {FREQ_OPTIONS.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => up("frequency", f.id)}
                    style={{
                      padding:    "14px 18px",
                      borderRadius: 14,
                      border:     `2px solid ${form.frequency === f.id ? T.p : T.border}`,
                      background: form.frequency === f.id ? T.pLight : T.card,
                      cursor:     "pointer",
                      display:    "flex",
                      alignItems: "center",
                      gap:        12,
                      transition: "all 0.15s",
                    }}
                  >
                    {/* Radio dot */}
                    <div
                      style={{
                        width:          20,
                        height:         20,
                        borderRadius:   10,
                        border:         `2px solid ${form.frequency === f.id ? T.p : T.border}`,
                        background:     form.frequency === f.id ? T.p : "transparent",
                        display:        "flex",
                        alignItems:     "center",
                        justifyContent: "center",
                      }}
                    >
                      {form.frequency === f.id && (
                        <div style={{ width: 8, height: 8, borderRadius: 4, background: "#fff" }} />
                      )}
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 16, color: form.frequency === f.id ? T.p : T.text }}>
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Day picker (custom only) */}
            {form.frequency === "custom" && (
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: T.mid, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Select Days
                </label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {DAYS.map((d, i) => (
                    <button
                      key={d}
                      onClick={() => toggleDay(i)}
                      style={{
                        width:        46,
                        height:       46,
                        borderRadius: 12,
                        border:       `2px solid ${form.days.includes(i) ? T.p : T.border}`,
                        background:   form.days.includes(i) ? T.p : T.card,
                        color:        form.days.includes(i) ? "#fff" : T.mid,
                        fontWeight:   800,
                        fontSize:     13,
                        cursor:       "pointer",
                        transition:   "all 0.15s",
                        fontFamily:   "inherit",
                      }}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                {errors.days && (
                  <p style={{ color: T.red, fontSize: 12, marginTop: 6 }}>{errors.days}</p>
                )}
              </div>
            )}

            {/* Time pickers */}
            {form.frequency !== "asneeded" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: T.mid, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Reminder Times
                  </label>
                  {form.times.length < 6 && (
                    <button
                      onClick={addTime}
                      style={{ background: T.pLight, border: "none", borderRadius: 8, padding: "6px 12px", color: T.p, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}
                    >
                      + Add Time
                    </button>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {form.times.map((t, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <input
                        type="time"
                        value={t}
                        onChange={(e) => updateTime(i, e.target.value)}
                        style={{
                          flex:         1,
                          padding:      "13px 16px",
                          borderRadius: 12,
                          border:       `1.5px solid ${T.border}`,
                          fontSize:     18,
                          fontWeight:   700,
                          color:        T.text,
                          background:   T.card,
                          cursor:       "pointer",
                          fontFamily:   "inherit",
                        }}
                      />
                      {form.times.length > 1 && (
                        <button
                          onClick={() => removeTime(i)}
                          style={{ width: 42, height: 42, borderRadius: 10, background: T.redL, border: "none", color: T.red, fontSize: 18, cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 2: Details + summary ── */}
        {step === 2 && (
          <div>
            <Input
              label="Special Instructions"
              value={form.instructions}
              onChange={(v) => up("instructions", v)}
              placeholder='e.g. "Take with food", "Before bed"'
            />
            <Input label="Start Date" value={form.startDate} onChange={(v) => up("startDate", v)} type="date" />

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: T.mid, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Notes (optional)
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => up("notes", e.target.value)}
                placeholder="Any extra notes about this medication..."
                rows={3}
                style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: `1.5px solid ${T.border}`, fontSize: 15, color: T.text, background: "#fff", resize: "none", fontFamily: "inherit" }}
              />
            </div>

            {/* Summary card */}
            <div style={{ background: T.pLight, borderRadius: 16, padding: 18, border: `1.5px solid ${T.p}33`, marginTop: 8 }}>
              <h4 style={{ fontSize: 14, fontWeight: 800, color: T.p, marginBottom: 12 }}>📋 Summary</h4>
              {[
                ["Medication",    `${form.icon} ${form.name} ${form.dosage}`],
                ["Category",      form.category],
                ["Frequency",     schedSummary],
                ["Times",         timesSummary],
                form.instructions && ["Instructions", form.instructions],
              ]
                .filter(Boolean)
                .map(([k, v]) => (
                  <div key={k} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: T.mid, minWidth: 90 }}>{k}:</span>
                    <span style={{ fontSize: 13, color: T.text, fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky bottom actions */}
      <div
        style={{
          position:     "fixed",
          bottom:       0,
          left:         "50%",
          transform:    "translateX(-50%)",
          width:        "100%",
          maxWidth:     480,
          padding:      "14px 20px",
          background:   T.card,
          borderTop:    `1px solid ${T.border}`,
          display:      "flex",
          gap:          10,
        }}
      >
        {step > 0 && (
          <Btn label="Back" onClick={() => setStep((s) => s - 1)} outline color={T.p} />
        )}
        <div style={{ flex: 1 }}>
          <Btn
            label={step < STEPS.length - 1
              ? "Continue →"
              : existing ? "Save Changes ✓" : "Add Medication ✓"}
            onClick={handleNext}
            color={step === STEPS.length - 1 ? T.teal : T.p}
            full
          />
        </div>
      </div>
    </div>
  );
}
