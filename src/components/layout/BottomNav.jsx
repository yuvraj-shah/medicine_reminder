import T from "../../styles/tokens";
import { NAV_TABS } from "../../constants";

/**
 * Fixed bottom navigation bar.
 *
 * Props:
 *   activeTab  {string}
 *   onTabChange {(id: string) => void}
 *   badges     {{ [tabId: string]: number }}  – red badge counts
 */
export default function BottomNav({ activeTab, onTabChange, badges = {} }) {
  return (
    <nav
      style={{
        position:        "fixed",
        bottom:          0,
        left:            "50%",
        transform:       "translateX(-50%)",
        width:           "100%",
        maxWidth:        480,
        background:      T.card,
        borderTop:       `1px solid ${T.border}`,
        display:         "flex",
        zIndex:          300,
        boxShadow:       "0 -4px 20px rgba(26,86,219,0.08)",
      }}
    >
      {NAV_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const badge    = badges[tab.id] || 0;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              flex:           1,
              padding:        "10px 0 8px",
              background:     "none",
              border:         "none",
              cursor:         "pointer",
              display:        "flex",
              flexDirection:  "column",
              alignItems:     "center",
              gap:            3,
              position:       "relative",
              fontFamily:     "inherit",
            }}
          >
            <span style={{ fontSize: isActive ? 24 : 21 }}>{tab.icon}</span>
            <span
              style={{
                fontSize:   10,
                fontWeight: isActive ? 800 : 500,
                color:      isActive ? T.p : T.light,
              }}
            >
              {tab.label}
            </span>

            {/* Active indicator */}
            {isActive && (
              <div
                style={{
                  position:     "absolute",
                  bottom:       0,
                  left:         "50%",
                  transform:    "translateX(-50%)",
                  width:        20,
                  height:       3,
                  borderRadius: "3px 3px 0 0",
                  background:   T.p,
                }}
              />
            )}

            {/* Badge */}
            {badge > 0 && (
              <div
                style={{
                  position:       "absolute",
                  top:            5,
                  right:          "50%",
                  transform:      "translateX(12px)",
                  background:     T.red,
                  color:          "#fff",
                  borderRadius:   10,
                  minWidth:       18,
                  height:         18,
                  fontSize:       11,
                  fontWeight:     900,
                  display:        "flex",
                  alignItems:     "center",
                  justifyContent: "center",
                  padding:        "0 4px",
                }}
              >
                {badge}
              </div>
            )}
          </button>
        );
      })}
    </nav>
  );
}
