import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import AnimatedBackground from "./components/AnimatedBackground";
import TimerPage from "./features/timer/TimerPage";
import StopwatchPage from "./features/stopwatch/StopwatchPage";
import PomodoroPage from "./features/pomodoro/PomodoroPage";
import CountdownPage from "./features/countdown/CountdownPage";
import WorldClockPage from "./features/worldclock/WorldClockPage";
import TasksPage from "./features/tasks/TasksPage";
import AnalyticsPage from "./features/analytics/AnalyticsPage";
import SettingsPage from "./features/settings/SettingsPage";
import type { NavKey } from "./types";
import "./styles/globals.css";

function AppShell() {
  const [active, setActive] = useState<NavKey>("timer");

  const renderPage = () => {
    switch (active) {
      case "timer":
        return <TimerPage onNavigate={setActive} />;
      case "stopwatch":
        return <StopwatchPage />;
      case "pomodoro":
        return <PomodoroPage />;
      case "countdown":
        return <CountdownPage />;
      case "worldclock":
        return <WorldClockPage />;
      case "tasks":
        return <TasksPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <TimerPage onNavigate={setActive} />;
    }
  };

  return (
    <div className="app-shell">
      <AnimatedBackground />
      <Sidebar active={active} onNavigate={setActive} />
      <div className="app-shell__main">
        <TopBar />
        {renderPage()}
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
