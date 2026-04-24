import T from "../styles/tokens";
import { getGreeting } from "../utils/timeHelpers";
import TodayDoseCard from "../components/ui/TodayDoseCard";
import Btn from "../components/ui/Btn";
import { EmptyState } from "../components/ui/Feedback";

/**
 * Home tab — shows today's adherence summary and dose list.
 *
 * Props:
 *   userData   {UserRecord}
 *   todayDoses {DoseItem[]}
 *   onTake     {(id: string) => void}
 *   onSkip     {(id: string) => void}
 *   onAddMed   {() => void}
 */
export default function HomeScreen({ userData, todayDoses, onTake, onSkip, onAddMed }) {
  const taken    = todayDoses.filter((d) => d.status === "taken").length;
  const due      = todayDoses.filter((d) => d.status === "due").length;
  const skipped  = todayDoses.filter((d) => d.status === "skipped").length;
  const total    = todayDoses.length;
  const upcoming = Math.max(0, total - taken - due - skipped);
  const adherence = total > 0 ? Math.round((taken / total) * 100) : 100;

  return (
    <div style={{ padding: "24px 20px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <p style={{ color: T.mid, fontSize: 14 }}>Good {getGreeting()},</p>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: T.text, marginTop: 2 }}>
            {userData.name.split(" ")[0]} 👋
          </h1>
        </div>
        <div
          style={{
            background:     T.p,
            color:          "#fff",
            width:          48,
            height:         48,
            borderRadius:   16,
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            fontWeight:     900,
            fontSize:       20,
          }}
        >
          {userData.name[0].toUpperCase()}
        </div>
      </div>

      {total > 0 ? (
        <>
          {/* Progress banner */}
          <div
            style={{
              background:   `linear-gradient(135deg, ${T.p} 0%, #1240A8 100%)`,
              borderRadius: 20,
              padding:      "20px",
              marginBottom: 20,
              color:        "#fff",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 15, fontWeight: 700, opacity: 0.85 }}>Today's Progress</span>
              <span style={{ fontSize: 24, fontWeight: 900 }}>{adherence}%</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.25)", borderRadius: 8, height: 8, marginBottom: 14 }}>
              <div style={{ width: `${adherence}%`, background: "#fff", borderRadius: 8, height: 8, transition: "width 0.6s ease" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              {[
                ["✅", taken,    "Taken"    ],
                ["⏰", due,      "Due Now"  ],
                ["⌛", upcoming, "Upcoming" ],
              ].map(([ic, val, label]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 20 }}>{ic}</div>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>{val}</div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Due now */}
          {due > 0 && (
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: T.red, marginBottom: 10 }}>⏰ Due Right Now</h3>
              {todayDoses.filter((d) => d.status === "due").map((d) => (
                <TodayDoseCard key={d.id} dose={d} onTake={onTake} onSkip={onSkip} />
              ))}
            </div>
          )}

          {/* Other doses */}
          {todayDoses.filter((d) => d.status !== "due").length > 0 && (
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: T.text, marginBottom: 10 }}>All Today's Doses</h3>
              {todayDoses.filter((d) => d.status !== "due").map((d) => (
                <TodayDoseCard key={d.id} dose={d} onTake={onTake} onSkip={onSkip} />
              ))}
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon="💊"
          title="No medications today"
          sub={
            (userData.meds || []).length > 0
              ? "None of your medications are scheduled for today."
              : "Add your first medication to get started."
          }
          action={(userData.meds || []).length === 0 ? "+ Add Medication" : undefined}
          onAction={onAddMed}
        />
      )}
    </div>
  );
}
