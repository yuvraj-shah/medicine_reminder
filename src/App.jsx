import { useState, useEffect } from "react";
import { loadSession, loadUsers } from "./utils/storage";
import AuthScreen from "./screens/AuthScreen";
import AppShell   from "./components/layout/AppShell";

/**
 * Application entry point.
 *
 * Responsibilities:
 *  1. On mount, check localStorage for a persisted session.
 *  2. If a valid session exists, load the user record and skip the auth screen.
 *  3. Render <AuthScreen> when logged out, <AppShell> when logged in.
 */
export default function App() {
  const [user,    setUser]    = useState(null);
  const [checked, setChecked] = useState(false); // avoids flash of auth screen

  useEffect(() => {
    const email = loadSession();
    if (email) {
      const users = loadUsers();
      if (users[email]) setUser(users[email]);
    }
    setChecked(true);
  }, []);

  // Avoid rendering anything before the session check completes
  if (!checked) return null;

  if (!user) {
    return <AuthScreen onLogin={(u) => setUser(u)} />;
  }

  return (
    <AppShell
      user={user}
      onLogout={() => setUser(null)}
    />
  );
}
