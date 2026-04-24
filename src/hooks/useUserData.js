// ─── useUserData ─────────────────────────────────────────────────────────────
// Wraps user state and keeps localStorage in sync whenever meds change.

import { useState, useCallback } from "react";
import { loadUsers, saveUsers } from "../utils/storage";

/**
 * @param {UserRecord} initialUser
 * @returns {{
 *   userData: UserRecord,
 *   saveUserData: (updated: UserRecord) => void,
 *   addMed: (med: MedRecord) => void,
 *   updateMed: (med: MedRecord) => void,
 *   deleteMed: (id: string) => void,
 * }}
 */
export function useUserData(initialUser) {
  const [userData, setUserData] = useState(initialUser);

  const saveUserData = useCallback((updated) => {
    const users = loadUsers();
    users[updated.email] = updated;
    saveUsers(users);
    setUserData(updated);
  }, []);

  const addMed = useCallback(
    (med) => {
      saveUserData({ ...userData, meds: [...(userData.meds || []), med] });
    },
    [userData, saveUserData]
  );

  const updateMed = useCallback(
    (med) => {
      const meds = (userData.meds || []).map((m) => (m.id === med.id ? med : m));
      saveUserData({ ...userData, meds });
    },
    [userData, saveUserData]
  );

  const deleteMed = useCallback(
    (id) => {
      const meds = (userData.meds || []).filter((m) => m.id !== id);
      saveUserData({ ...userData, meds });
    },
    [userData, saveUserData]
  );

  return { userData, saveUserData, addMed, updateMed, deleteMed };
}
