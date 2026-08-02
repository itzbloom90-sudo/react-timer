import { useEffect, useState } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getRemaining(target: string): Remaining {
  const diff = new Date(target).getTime() - Date.now();
  if (!target || Number.isNaN(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const isPast = diff <= 0;
  const abs = Math.abs(diff);
  return {
    days: Math.floor(abs / 86_400_000),
    hours: Math.floor((abs % 86_400_000) / 3_600_000),
    minutes: Math.floor((abs % 3_600_000) / 60_000),
    seconds: Math.floor((abs % 60_000) / 1000),
    isPast,
  };
}

function CountdownPage() {
  const [eventName, setEventName] = useLocalStorage("countdown-event-name", "");
  const [targetDate, setTargetDate] = useLocalStorage("countdown-target", "");
  const [remaining, setRemaining] = useState<Remaining>(() => getRemaining(targetDate));

  useEffect(() => {
    setRemaining(getRemaining(targetDate));
    const id = setInterval(() => setRemaining(getRemaining(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Minutes", value: remaining.minutes },
    { label: "Seconds", value: remaining.seconds },
  ];

  return (
    <div className="page countdown-page">
      <div className="panel-card countdown-form">
        <div className="panel-card__header">
          <h3>Set a countdown</h3>
        </div>
        <div className="countdown-form__row">
          <label>
            Event name
            <input
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="e.g. Final exam"
              maxLength={40}
            />
          </label>
          <label>
            Target date & time
            <input
              type="datetime-local"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="countdown-display">
        <h2 className="countdown-display__title">{eventName || "Your countdown"}</h2>
        {!targetDate ? (
          <p className="panel-card__empty">Pick a date above to start the countdown.</p>
        ) : (
          <>
            <div className="countdown-display__units">
              {units.map((u) => (
                <div className="countdown-unit" key={u.label}>
                  <span className="countdown-unit__value">{String(u.value).padStart(2, "0")}</span>
                  <span className="countdown-unit__label">{u.label}</span>
                </div>
              ))}
            </div>
            {remaining.isPast && <p className="countdown-display__past">This moment has already passed.</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default CountdownPage;
