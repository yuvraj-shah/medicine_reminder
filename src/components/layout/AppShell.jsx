import { useState } from "react";
import T from "../../styles/tokens";
import globalCss from "../../styles/global";

import { useUserData }      from "../../hooks/useUserData";
import { useTodaySchedule } from "../../hooks/useTodaySchedule";
import { useToast }         from "../../hooks/useToast";

import BottomNav            from "./BottomNav";
import { Toast, DeleteConfirmModal } from "../ui/Feedback";

import HomeScreen        from "../../screens/HomeScreen";
import MedicationsScreen from "../../screens/MedicationsScreen";
import ScheduleScreen    from "../../screens/ScheduleScreen";
import ProfileScreen     from "../../screens/ProfileScreen";
import MedFormScreen     from "../../screens/MedFormScreen";

/**
 * Root shell rendered after successful login.
 *
 * Props:
 *   user     {UserRecord}
 *   onLogout {() => void}
 */
export default function AppShell({ user, onLogout }) {
  const { userData, addMed, updateMed, deleteMed } = useUserData(user);
  const { todayDoses, handleTake, handleSkip }     = useTodaySchedule(userData);
  const { toast, showToast }                       = useToast();

  const [tab,           setTab]           = useState("home");
  const [showForm,      setShowForm]      = useState(false);
  const [editMed,       setEditMed]       = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // med id

  // ── Med CRUD handlers ──────────────────────────────────────────────────────
  const handleSaveMed = (form) => {
    const isEdit = (userData.meds || []).some((m) => m.id === form.id);
    if (isEdit) {
      updateMed(form);
      showToast(`${form.name} updated!`);
    } else {
      addMed(form);
      showToast(`${form.name} added!`);
    }
    setShowForm(false);
    setEditMed(null);
    setTab("meds");
  };

  const handleDeleteConfirmed = () => {
    const med = (userData.meds || []).find((m) => m.id === deleteConfirm);
    deleteMed(deleteConfirm);
    setDeleteConfirm(null);
    showToast(`${med?.name ?? "Medication"} removed.`, "warn");
  };

  const handleTakeDose = (id) => { handleTake(id); showToast("Dose recorded! 🎉"); };
  const handleSkipDose = (id) => { handleSkip(id); showToast("Dose skipped.", "warn"); };

  const openAdd  = ()    => { setEditMed(null); setShowForm(true); };
  const openEdit = (med) => { setEditMed(med);  setShowForm(true); };

  // ── Full-screen form (overlays everything) ─────────────────────────────────
  if (showForm || editMed) {
    return (
      <MedFormScreen
        existing={editMed}
        onSave={handleSaveMed}
        onBack={() => { setShowForm(false); setEditMed(null); }}
      />
    );
  }

  // ── Due-dose count for nav badge ───────────────────────────────────────────
  const dueBadge = todayDoses.filter((d) => d.status === "due").length;

  return (
    <div
      style={{
        maxWidth:   480,
        margin:     "0 auto",
        background: T.bg,
        minHeight:  "100vh",
        fontFamily: "'DM Sans', sans-serif",
        position:   "relative",
      }}
    >
      {/* Inject global styles once */}
      <style>{globalCss}</style>

      {/* Scrollable content area */}
      <div style={{ paddingBottom: 80, overflowY: "auto", maxHeight: "100vh" }}>
        {tab === "home" && (
          <HomeScreen
            userData={userData}
            todayDoses={todayDoses}
            onTake={handleTakeDose}
            onSkip={handleSkipDose}
            onAddMed={openAdd}
          />
        )}

        {tab === "meds" && (
          <MedicationsScreen
            meds={userData.meds || []}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={(id) => setDeleteConfirm(id)}
          />
        )}

        {tab === "schedule" && (
          <ScheduleScreen
            meds={userData.meds || []}
            onAddMed={openAdd}
          />
        )}

        {tab === "profile" && (
          <ProfileScreen
            userData={userData}
            todayDoses={todayDoses}
            onLogout={onLogout}
          />
        )}
      </div>

      {/* Bottom navigation */}
      <BottomNav
        activeTab={tab}
        onTabChange={setTab}
        badges={{ home: dueBadge }}
      />

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <DeleteConfirmModal
          medName={(userData.meds || []).find((m) => m.id === deleteConfirm)?.name ?? ""}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}

      {/* Toast feedback */}
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  );
}
