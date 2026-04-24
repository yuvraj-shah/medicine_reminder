// ─── Global CSS (injected via <style> in AppShell) ───────────────────────────
// Fonts, resets and keyframe animations live here so they are declared once.

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #F8FAFF;
    font-family: 'DM Sans', sans-serif;
  }

  input, select, textarea, button {
    font-family: 'DM Sans', sans-serif;
  }

  ::-webkit-scrollbar        { width: 4px; }
  ::-webkit-scrollbar-thumb  { background: #CBD5E1; border-radius: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0);    }
  }

  @keyframes pop {
    0%   { transform: scale(0.9); opacity: 0; }
    60%  { transform: scale(1.04);            }
    100% { transform: scale(1);   opacity: 1; }
  }

  @keyframes shake {
    0%,100% { transform: translateX(0);  }
    20%,60% { transform: translateX(-6px); }
    40%,80% { transform: translateX(6px);  }
  }

  .fadeUp { animation: fadeUp 0.35s ease both; }
  .pop    { animation: pop   0.3s  ease both; }
  .shake  { animation: shake 0.4s  ease;      }
`;

export default globalCss;
