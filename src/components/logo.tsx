/** Redrawn from Echo's earlier website. Replace with the official logo file when Echo supplies it. */
export function Logo({ light = false }: { light?: boolean }) {
  const [main, sub, red] = light ? ["#fff", "#c5cfe8", "#ff4d61"] : ["#07266e", "#576278", "#d6152d"];
  return (
    <svg role="img" aria-label="Echo Group of Companies" viewBox="0 4 462 124">
      <text x="14" y="94" fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="104" fill={main}>echo</text>
      <text x="19" y="122" fontFamily="Arial,sans-serif" fontSize="21" letterSpacing="3" fill={sub}>GROUP OF COMPANIES</text>
      <path d="M8 16 H46 M8 29 H40" stroke={red} strokeWidth="8" strokeLinecap="round"/>
      <circle cx="412" cy="59" r="35" fill="none" stroke={main} strokeWidth="5"/>
      <path d="M380 59 H444 M412 24 V94 M395 29 Q373 59 395 89 M429 29 Q451 59 429 89" stroke={main} strokeWidth="3" fill="none"/>
      <path d="M373 80 Q416 99 452 42" stroke={red} strokeWidth="7" fill="none"/>
      <path d="M439 45 L453 37 L452 54" stroke={red} strokeWidth="6" fill="none"/>
    </svg>
  );
}
