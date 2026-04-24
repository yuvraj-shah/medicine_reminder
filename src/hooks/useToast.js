// ─── useToast ─────────────────────────────────────────────────────────────────
// Lightweight toast queue with auto-dismiss.

import { useState, useCallback } from "react";

/**
 * @returns {{
 *   toast: { msg: string, type: "success"|"warn" } | null,
 *   showToast: (msg: string, type?: "success"|"warn") => void,
 * }}
 */
export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return { toast, showToast };
}
