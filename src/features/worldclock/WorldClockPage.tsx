import { useEffect, useState } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";

const AVAILABLE_ZONES = [
  { id: "America/New_York", label: "New York" },
  { id: "America/Los_Angeles", label: "Los Angeles" },
  { id: "America/Chicago", label: "Chicago" },
  { id: "Europe/London", label: "London" },
  { id: "Europe/Paris", label: "Paris" },
  { id: "Asia/Karachi", label: "Karachi" },
  { id: "Asia/Dubai", label: "Dubai" },
  { id: "Asia/Kolkata", label: "New Delhi" },
  { id: "Asia/Shanghai", label: "Shanghai" },
  { id: "Asia/Tokyo", label: "Tokyo" },
  { id: "Australia/Sydney", label: "Sydney" },
];

function WorldClockPage() {
  const [selected, setSelected] = useLocalStorage<string[]>("world-clock-zones", [
    "America/New_York",
    "Europe/London",
    "Asia/Karachi",
    "Asia/Tokyo",
  ]);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const toggleZone = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((z) => z !== id) : [...prev, id]
    );
  };

  return (
    <div className="page worldclock-page">
      <div className="panel-card">
        <div className="panel-card__header">
          <h3>Choose cities</h3>
        </div>
        <div className="worldclock-picker">
          {AVAILABLE_ZONES.map((zone) => (
            <button
              key={zone.id}
              className={`worldclock-picker__chip ${selected.includes(zone.id) ? "is-active" : ""}`}
              onClick={() => toggleZone(zone.id)}
            >
              {zone.label}
            </button>
          ))}
        </div>
      </div>

      <div className="worldclock-grid">
        {selected.map((zoneId) => {
          const zone = AVAILABLE_ZONES.find((z) => z.id === zoneId);
          const time = now.toLocaleTimeString(undefined, {
            timeZone: zoneId,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });
          const date = now.toLocaleDateString(undefined, {
            timeZone: zoneId,
            weekday: "short",
            month: "short",
            day: "numeric",
          });
          return (
            <div className="worldclock-card" key={zoneId}>
              <div className="worldclock-card__city">{zone?.label ?? zoneId}</div>
              <div className="worldclock-card__time">{time}</div>
              <div className="worldclock-card__date">{date}</div>
            </div>
          );
        })}
        {selected.length === 0 && (
          <p className="panel-card__empty">Choose a city above to add its clock.</p>
        )}
      </div>
    </div>
  );
}

export default WorldClockPage;
