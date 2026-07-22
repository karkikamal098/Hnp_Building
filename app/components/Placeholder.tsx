/**
 * Media placeholder.
 *
 * A large part of the catalogue has no photography yet. A blank grey box makes
 * a page read as broken; a material-tinted panel carrying the piece's initials
 * reads as deliberate. The tint is derived from the item's own handle so the
 * same product always gets the same colour, and a grid of cut holes echoes the
 * perforated screens H&P actually fabricate.
 */

const TINTS = [
  // corten, early oxide
  ['#7a3a1a', '#3d1d0e'],
  // corten, mature patina
  ['#5c3520', '#241409'],
  // mill steel
  ['#4a4f53', '#1c1f21'],
  // stainless
  ['#6b7075', '#2b2e30'],
  // aluminum
  ['#8a8d8f', '#3a3c3e'],
] as const;

function hashOf(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function initialsOf(label: string) {
  return label
    .replace(/[^a-zA-Z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join('');
}

export function Placeholder({
  label,
  seed,
  showInitials = true,
}: {
  label: string;
  seed?: string;
  showInitials?: boolean;
}) {
  const hash = hashOf(seed ?? label);
  const [from, to] = TINTS[hash % TINTS.length]!;
  const patternId = `perf-${hash.toString(36)}`;

  return (
    <svg
      className="placeholder"
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${label} — photograph pending`}
    >
      <defs>
        <linearGradient id={`${patternId}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <pattern
          id={patternId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="10" cy="10" r="2.4" fill="rgba(0,0,0,0.28)" />
        </pattern>
      </defs>

      <rect width="300" height="400" fill={`url(#${patternId}-bg)`} />
      <rect width="300" height="400" fill={`url(#${patternId})`} />

      {showInitials ? (
        <text
          x="150"
          y="200"
          textAnchor="middle"
          dominantBaseline="central"
          fill="rgba(244, 241, 236, 0.5)"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="42"
          letterSpacing="6"
        >
          {initialsOf(label)}
        </text>
      ) : null}
    </svg>
  );
}
