import type { NavKey } from "../types";
import { useAppState } from "../context/AppContext";

interface NavItem {
  key: NavKey;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: "timer", label: "Timer", icon: "◷" },
  { key: "stopwatch", label: "Stopwatch", icon: "◔" },
  { key: "pomodoro", label: "Pomodoro", icon: "◕" },
  { key: "countdown", label: "Countdown", icon: "⧗" },
  { key: "worldclock", label: "World Clock", icon: "◐" },
  { key: "tasks", label: "Tasks", icon: "☑" },
  { key: "analytics", label: "Analytics", icon: "▤" },
  { key: "settings", label: "Settings", icon: "⚙" },
];

interface SidebarProps {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
}

function Sidebar({ active, onNavigate }: SidebarProps) {
  const { streakDays } = useAppState();
  const streakLabels = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand__mark">⚡</div>
        <div>
          <div className="sidebar-brand__title">React Timer</div>
          <div className="sidebar-brand__tagline">FOCUS · ACHIEVE · REPEAT</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`sidebar-nav__item ${active === item.key ? "is-active" : ""}`}
            onClick={() => onNavigate(item.key)}
            aria-current={active === item.key ? "page" : undefined}
          >
            <span className="sidebar-nav__icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-promo">
        <p className="sidebar-promo__title">Level up your productivity</p>
        <p className="sidebar-promo__text">Track, analyze and improve your focus every day.</p>
        <button className="sidebar-promo__btn" onClick={() => onNavigate("analytics")}>
          View analytics →
        </button>
      </div>

      <div className="sidebar-streak">
        <div className="sidebar-streak__header">
          <span className="sidebar-streak__flame">🔥</span>
          <div>
            <div className="sidebar-streak__days">{streakDays} day{streakDays === 1 ? "" : "s"}</div>
            <div className="sidebar-streak__caption">Keep it going!</div>
          </div>
        </div>
        <div className="sidebar-streak__week">
          {streakLabels.map((label, i) => (
            <span
              key={i}
              className={`sidebar-streak__dot ${i < Math.min(streakDays, 7) ? "is-filled" : ""}`}
              title={label}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
