import T from "../styles/tokens";
import Btn from "../components/ui/Btn";
import { clearSession } from "../utils/storage";

/**
 * Profile tab — user info, stats, sign-out.
 *
 * Props:
 *   userData   {UserRecord}
 *   todayDoses {DoseItem[]}
 *   onLogout   {() => void}
 */
export default function ProfileScreen({ userData, todayDoses, onLogout }) {
  const taken = todayDoses.filter((d) => d.status === "taken").length;
  const total = todayDoses.length;
  const meds  = userData.meds || [];

  const handleLogout = () => {
    clearSession();
    onLogout();
  };

  return (
    <div style={{ padding: "24px 20px" }}>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: T.text, marginBottom: 20 }}>
        Profile
      </h1>

      {/* Avatar banner */}
      <div
        style={{
          background:   `linear-gradient(135deg, ${T.p} 0%, #047857 100%)`,
          borderRadius: 20,
          padding:      "24px",
          color:        "#fff",
          marginBottom: 20,
          textAlign:    "center",
        }}
      >
        <div
          style={{
            width:          72,
            height:         72,
            borderRadius:   24,
            background:     "rgba(255,255,255,0.25)",
            display:        "inline-flex",
            alignItems:     "center",
            justifyContent: "center",
            fontWeight:     900,
            fontSize:       32,
            marginBottom:   10,
          }}
        >
          {userData.name[0].toUpperCase()}
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 4 }}>{userData.name}</h2>
        <p style={{ opacity: 0.8, fontSize: 14 }}>{userData.email}</p>

        {/* Quick stats */}
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 32 }}>
          {[
            [meds.length,    "Medications" ],
            [todayDoses.length, "Today's Doses"],
          ].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 900 }}>{val}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats list */}
      <div
        style={{
          background:   T.card,
          borderRadius: 18,
          overflow:     "hidden",
          boxShadow:    T.sh,
          marginBottom: 20,
        }}
      >
        {[
          { icon: "💊", label: "Total Medications",       val: meds.length },
          { icon: "📅", label: "Daily Meds",              val: meds.filter((m) => m.frequency === "daily").length },
          { icon: "📆", label: "Custom Schedule Meds",    val: meds.filter((m) => m.frequency === "custom").length },
          { icon: "🔁", label: "As-Needed Meds",          val: meds.filter((m) => m.frequency === "asneeded").length },
          { icon: "✅", label: "Taken Today",              val: `${taken} / ${total}` },
        ].map(({ icon, label, val }, i, arr) => (
          <div
            key={label}
            style={{
              display:        "flex",
              justifyContent: "space-between",
              alignItems:     "center",
              padding:        "15px 18px",
              borderBottom:   i < arr.length - 1 ? `1px solid ${T.border}` : "none",
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <span style={{ fontSize: 15, fontWeight: 600, color: T.text }}>{label}</span>
            </div>
            <span style={{ fontWeight: 800, color: T.p, fontSize: 16 }}>{val}</span>
          </div>
        ))}
      </div>

      <Btn label="Sign Out" onClick={handleLogout} outline color={T.red} full />

      <p
        style={{
          textAlign:  "center",
          color:      T.light,
          fontSize:   12,
          marginTop:  20,
          lineHeight: 1.6,
        }}
      >
        MedReminder+ · Data stored securely on this device.
        <br />
        This app is not a substitute for medical advice.
      </p>
    </div>
  );
}
