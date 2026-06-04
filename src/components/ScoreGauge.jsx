export default function ScoreGauge({ pct, color, size = 200 }) {
  const radius = (size / 2) * 0.75;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = (pct / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth={size * 0.08}
      />
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={size * 0.08}
        strokeDasharray={`${filled} ${circumference}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 1s ease' }}
      />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{
          transform: `rotate(90deg) translate(0px, -${size}px)`,
          transformOrigin: `${cx}px ${cy}px`,
          fontSize: size * 0.22,
          fontWeight: 800,
          fill: '#1e293b',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {pct}%
      </text>
    </svg>
  );
}
