export default function PumpDiagram() {
  return (
    <svg
      viewBox="0 0 900 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram: the pump controller sits between the motor and the tank, with manual, app and schedule control."
    >
      <defs>
        <pattern id="pd-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#111c22" opacity="0.08" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="900" height="400" rx="24" fill="url(#pd-dots)" />

      {/* Motor/pump */}
      <g transform="translate(70,150)">
        <rect x="0" y="20" width="110" height="80" rx="14" fill="#fcfefd" stroke="#111c22" strokeWidth="3" />
        <circle cx="55" cy="60" r="26" fill="#f3f8f6" stroke="#39444a" strokeWidth="2.5" />
        <path d="M55 48 L63 60 L55 72 L47 60 Z" fill="#00a25e" />
        <rect x="100" y="48" width="16" height="24" rx="4" fill="#bcc7c2" />
        <text x="55" y="122" textAnchor="middle" fontSize="16" fontWeight="700" fill="#111c22">Pump / motor</text>
        <text x="55" y="140" textAnchor="middle" fontSize="12.5" fill="#606b70">Your existing setup</text>
      </g>

      {/* Line to controller */}
      <path d="M232 200 H318" stroke="#00a25e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="232" cy="200" r="5" fill="#18c376" />

      {/* Controller */}
      <g transform="translate(320,140)">
        <rect x="0" y="0" width="170" height="130" rx="18" fill="#fcfefd" stroke="#111c22" strokeWidth="3" />
        <rect x="18" y="18" width="134" height="52" rx="10" fill="#dffaea" stroke="#00a25e" strokeWidth="2.5" />
        <circle cx="38" cy="44" r="7" fill="#18c376" />
        <path d="M54 44 H120" stroke="#007c47" strokeWidth="3" strokeLinecap="round" />
        <circle cx="134" cy="44" r="6" fill="#111c22" />
        <text x="85" y="100" textAnchor="middle" fontSize="16" fontWeight="700" fill="#111c22">Automize</text>
        <text x="85" y="118" textAnchor="middle" fontSize="12.5" fill="#606b70">Pump controller</text>
      </g>

      {/* Line to tank */}
      <path d="M492 200 H578" stroke="#00a25e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="578" cy="200" r="5" fill="#18c376" />

      {/* Tank */}
      <g transform="translate(580,150)">
        <path d="M0 20 H100 L92 100 H8 Z" fill="#fcfefd" stroke="#111c22" strokeWidth="3" />
        <path d="M10 60 H90 L84 92 H16 Z" fill="#e0f1fe" />
        <ellipse cx="50" cy="20" rx="50" ry="10" fill="#f3f8f6" stroke="#111c22" strokeWidth="3" />
        <text x="50" y="122" textAnchor="middle" fontSize="16" fontWeight="700" fill="#111c22">Tank</text>
        <text x="50" y="140" textAnchor="middle" fontSize="12.5" fill="#606b70">Level-aware fill</text>
      </g>

      {/* Dashed lines up to control modes */}
      <g stroke="#bcc7c2" strokeWidth="2" strokeDasharray="5 6">
        <path d="M405 140 V70" />
        <path d="M405 70 L170 70 L170 100" />
        <path d="M405 70 L640 70 L640 100" />
      </g>

      {/* Manual switch icon */}
      <g transform="translate(140,30)">
        <rect x="0" y="0" width="60" height="70" rx="12" fill="#fcfefd" stroke="#39444a" strokeWidth="3" />
        <rect x="18" y="14" width="24" height="40" rx="12" fill="#f3f8f6" stroke="#607570" strokeWidth="2.5" />
        <circle cx="30" cy="26" r="7" fill="#18c376" />
      </g>
      <text x="170" y="115" textAnchor="middle" fontSize="14" fontWeight="600" fill="#39444a">Manual switch</text>

      {/* App icon */}
      <g transform="translate(375,10)">
        <rect x="0" y="0" width="60" height="55" rx="10" fill="#fcfefd" stroke="#39444a" strokeWidth="3" />
        <path d="M10 42 L24 26 L34 34 L50 14" stroke="#00a25e" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x="405" y="80" textAnchor="middle" fontSize="14" fontWeight="600" fill="#39444a">App control</text>

      {/* Schedule icon */}
      <g transform="translate(610,20)">
        <circle cx="30" cy="30" r="30" fill="#fcfefd" stroke="#39444a" strokeWidth="3" />
        <path d="M30 14 V30 L42 38" stroke="#00a25e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <text x="640" y="80" textAnchor="middle" fontSize="14" fontWeight="600" fill="#39444a">Scheduling</text>

      <text x="450" y="375" textAnchor="middle" fontSize="13" fill="#848e93">
        Manual switch always works locally — app and schedule control layer on top
      </text>
    </svg>
  );
}
