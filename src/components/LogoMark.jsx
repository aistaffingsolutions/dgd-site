export default function LogoMark({ size = 32 }) {
  const id = `lgf-${size}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 52 64"
      width={size}
      height={Math.round(size * 64 / 52)}
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", flexShrink: 0 }}
    >
      <defs>
        <radialGradient id={id} cx="38%" cy="30%" r="52%">
          <stop offset="0%" stopColor="#F5F0E8" stopOpacity="0.42"/>
          <stop offset="100%" stopColor="#F5F0E8" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Outer flame — forest green */}
      <path
        d="M26 4
           C 34 11 44 22 42 35
           C 40 46 34 56 26 58
           C 18 56 12 46 10 35
           C 8 22 18 11 26 4Z"
        fill="#2C5F2E"
      />

      {/* Inner flame — deep gold */}
      <path
        d="M26 20
           C 31 27 33 34 31 41
           C 30 47 28 51 26 52
           C 24 51 22 47 21 41
           C 19 34 21 27 26 20Z"
        fill="#8B6914"
        opacity="0.84"
      />

      {/* Luminous highlight */}
      <path
        d="M26 4
           C 34 11 44 22 42 35
           C 40 46 34 56 26 58
           C 18 56 12 46 10 35
           C 8 22 18 11 26 4Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}
