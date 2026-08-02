
export interface RingSegment {
  label: string;
  minutes: number;
  color: string;
}

interface TodayOverviewRingProps {
  segments: RingSegment[];
}

function TodayOverviewRing({ segments }: TodayOverviewRingProps) {
  const total = segments.reduce((sum, s) => sum + s.minutes, 0);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  return (
    <div className="overview-ring">
      <svg viewBox="0 0 110 110" className="overview-ring__svg">
        <circle cx="55" cy="55" r={radius} className="overview-ring__track" />
        {total > 0 &&
          segments.map((segment, i) => {
            const length = (segment.minutes / total) * circumference;
            const dashArray = `${length} ${circumference - length}`;
            const dashOffset = -offset;
            offset += length;
            return (
              <circle
                key={i}
                cx="55"
                cy="55"
                r={radius}
                stroke={segment.color}
                strokeWidth="10"
                fill="none"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 55 55)"
                strokeLinecap="round"
              />
            );
          })}
      </svg>
      <div className="overview-ring__center">
        <span className="overview-ring__value">
          {hours}h {minutes}m
        </span>
        <span className="overview-ring__caption">Total focus</span>
      </div>
    </div>
  );
}

export default TodayOverviewRing;
