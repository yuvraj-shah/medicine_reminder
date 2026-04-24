import { useState } from "react";
import T from "../styles/tokens";
import { Input } from "../components/ui/FormFields";
import Btn from "../components/ui/Btn";
import { loadUsers, saveUsers, saveSession } from "../utils/storage";

/**
 * Full-page authentication screen (sign-in / create-account).
 *
 * Props:
 *   onLogin  {(user: UserRecord) => void}
 */
export default function AuthScreen({ onLogin }) {
  const [mode,  setMode]  = useState("login"); // "login" | "signup"
  const [form,  setForm]  = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [shake,  setShake]  = useState(false);

  const up = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (mode === "signup" && !form.name.trim())        e.name    = "Name is required";
    if (!form.email.includes("@"))                      e.email   = "Enter a valid email";
    if (form.password.length < 6)                       e.password = "At least 6 characters";
    if (mode === "signup" && form.password !== form.confirm) e.confirm = "Passwords don't match";
    return e;
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); triggerShake(); return; }
    setErrors({});

    const users = loadUsers();
    const key   = form.email.toLowerCase();

    if (mode === "login") {
      const u = users[key];
      if (!u || u.password !== form.password) {
        setErrors({ email: "Invalid email or password" });
        triggerShake();
        return;
      }
      saveSession(key);
      onLogin(u);
    } else {
      if (users[key]) { setErrors({ email: "Account already exists" }); return; }
      const newUser = {
        name:      form.name.trim(),
        email:     key,
        password:  form.password,
        meds:      [],
        createdAt: Date.now(),
      };
      users[key] = newUser;
      saveUsers(users);
      saveSession(key);
      onLogin(newUser);
    }
  };

  return (
    <div
      style={{
        minHeight:       "100vh",
        background:      "linear-gradient(150deg, #EBF2FF 0%, #ECFDF5 100%)",
        display:         "flex",
        flexDirection:   "column",
        alignItems:      "center",
        justifyContent:  "center",
        padding:         24,
        fontFamily:      "'DM Sans', sans-serif",
      }}
    >
      <div className="fadeUp" style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div
            style={{
              width:        72,
              height:       72,
              borderRadius: 22,
              background:   T.p,
              display:      "inline-flex",
              alignItems:   "center",
              justifyContent: "center",
              fontSize:     38,
              marginBottom: 14,
              boxShadow:    `0 8px 28px ${T.p}44`,
            }}
          >
            💊
          </div>
          <h1
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize:   32,
              color:      T.text,
              lineHeight: 1.1,
            }}
          >
            MedReminder<span style={{ color: T.p }}>+</span>
          </h1>
          <p style={{ color: T.mid, fontSize: 15, marginTop: 6 }}>
            Your personal medication companion
          </p>
        </div>

        {/* Card */}
        <div
          className={shake ? "shake" : ""}
          style={{
            background:   T.card,
            borderRadius: 24,
            padding:      "28px 24px",
            boxShadow:    T.shMd,
          }}
        >
          {/* Mode tabs */}
          <div
            style={{
              display:      "flex",
              background:   T.bg,
              borderRadius: 12,
              padding:      4,
              marginBottom: 24,
            }}
          >
            {["login", "signup"].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); }}
                style={{
                  flex:         1,
                  padding:      "10px",
                  borderRadius: 10,
                  border:       "none",
                  cursor:       "pointer",
                  fontWeight:   700,
                  fontSize:     15,
                  background:   mode === m ? T.p : "transparent",
                  color:        mode === m ? "#fff" : T.mid,
                  transition:   "all 0.2s",
                  fontFamily:   "inherit",
                }}
              >
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <Input label="Full Name"  value={form.name}    onChange={(v) => up("name", v)}    placeholder="Margaret Chen"   error={errors.name} />
          )}
          <Input label="Email Address" value={form.email}   onChange={(v) => up("email", v)}   placeholder="you@email.com"   type="email"    error={errors.email} />
          <Input label="Password"      value={form.password} onChange={(v) => up("password", v)} placeholder="Min. 6 characters" type="password" error={errors.password} />
          {mode === "signup" && (
            <Input label="Confirm Password" value={form.confirm} onChange={(v) => up("confirm", v)} placeholder="Repeat password" type="password" error={errors.confirm} />
          )}

          <div style={{ marginTop: 8 }}>
            <Btn
              label={mode === "login" ? "Sign In →" : "Create Account →"}
              onClick={handleSubmit}
              color={T.p}
              size="lg"
              full
            />
          </div>

          <p style={{ textAlign: "center", fontSize: 13, color: T.light, marginTop: 16, lineHeight: 1.6 }}>
            Your data is stored locally on this device.
          </p>
        </div>
      </div>
    </div>
  );
}
