
interface StatCardProps {
  icon: string;
  accent: "emerald" | "blue" | "violet" | "amber";
  label: string;
  value: string;
  caption: string;
  trend?: string;
}

function StatCard({ icon, accent, label, value, caption, trend }: StatCardProps) {
  return (
    <div className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__body">
        <div className="stat-card__label">{label}</div>
        <div className="stat-card__value">{value}</div>
        <div className="stat-card__footer">
          <span className="stat-card__caption">{caption}</span>
          {trend && <span className="stat-card__trend">{trend}</span>}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
