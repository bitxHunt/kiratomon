const SPIKES = 18;
const LENGTHS = [1, 0.88, 0.96, 0.84, 0.93];

const POINTS = Array.from({ length: SPIKES * 2 }, (_, index) => {
  const angle = (index / (SPIKES * 2)) * Math.PI * 2;
  const outer = LENGTHS[(index / 2) % LENGTHS.length] ?? 0.9;
  const radius = (index % 2 === 0 ? outer : 0.7) * 98;
  return `${(100 + Math.cos(angle) * radius).toFixed(1)},${(100 + Math.sin(angle) * radius).toFixed(1)}`;
}).join(" ");

/** The jagged "POW" shape. */
export function Burst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <polygon
        points={POINTS}
        className="fill-accent stroke-ink"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
