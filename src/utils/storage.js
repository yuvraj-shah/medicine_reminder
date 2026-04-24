// ─── Storage utilities ────────────────────────────────────────────────────────
// All localStorage access is funnelled through these helpers so the rest of the
// app never touches the Web Storage API directly.

import { STORAGE_KEYS } from "../constants";

// ── Users store ───────────────────────────────────────────────────────────────

/** @returns {{ [email: string]: UserRecord }} */
export const loadUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "{}");
  } catch {
    return {};
  }
};

/** @param {{ [email: string]: UserRecord }} users */
export const saveUsers = (users) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  } catch { /* quota exceeded – fail silently */ }
};

// ── Session ───────────────────────────────────────────────────────────────────

/** @returns {string|null} logged-in email or null */
export const loadSession = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.SESSION) || null;
  } catch {
    return null;
  }
};

/** @param {string} email */
export const saveSession = (email) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SESSION, email);
  } catch {}
};

export const clearSession = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  } catch {}
};

// ── Per-user daily dose log ───────────────────────────────────────────────────

/**
 * Build a storage key for today's dose log, scoped to the user.
 * @param {string} email
 */
const todayLogKey = (email) =>
  `medlog_${email}_${new Date().toDateString()}`;

/** @returns {{ [doseId: string]: "taken"|"skipped" }} */
export const loadTodayLog = (email) => {
  try {
    return JSON.parse(localStorage.getItem(todayLogKey(email)) || "{}");
  } catch {
    return {};
  }
};

/**
 * @param {string} email
 * @param {{ [doseId: string]: "taken"|"skipped" }} log
 */
export const saveTodayLog = (email, log) => {
  try {
    localStorage.setItem(todayLogKey(email), JSON.stringify(log));
  } catch {}
};
