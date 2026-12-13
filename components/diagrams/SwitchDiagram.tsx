export default function SwitchDiagram() {
  return (
    <svg
      viewBox="0 0 900 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram: a master node in the switchboard connects over a wired chain to slave nodes, with optional app and cloud control."
    >
      <defs>
        <pattern id="sw-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#111c22" opacity="0.08" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="900" height="420" rx="24" fill="url(#sw-dots)" />

      {/* App + cloud (dashed, optional) */}
      <g stroke="#bcc7c2" strokeWidth="2" strokeDasharray="5 6">
        <path d="M160 150 L160 90" />
        <path d="M160 90 L420 90 L420 128" />
        <path d="M420 90 L680 90 L680 128" />
      </g>

      {/* Phone icon */}
      <g transform="translate(130,40)">
        <rect x="0" y="0" width="60" height="98" rx="12" fill="#fcfefd" stroke="#39444a" strokeWidth="3" />
        <rect x="10" y="12" width="40" height="64" rx="3" fill="#dffaea" />
        <circle cx="30" cy="86" r="4" fill="#39444a" />
      </g>
      <text x="160" y="160" textAnchor="middle" fontSize="15" fontWeight="600" fill="#39444a">App control</text>

      {/* Cloud icon */}
      <g transform="translate(388,55)">
        <path
          d="M18 55 C4 55 0 42 10 35 C8 20 25 10 38 18 C46 6 68 10 66 26 C78 26 80 44 66 48 C66 52 62 55 58 55 Z"
          fill="#fcfefd"
          stroke="#39444a"
          strokeWidth="3"
        />
      </g>
      <text x="420" y="160" textAnchor="middle" fontSize="15" fontWeight="600" fill="#39444a">Cloud (optional)</text>

      {/* Gateway icon */}
      <g transform="translate(648,50)">
        <rect x="6" y="10" width="56" height="40" rx="8" fill="#fcfefd" stroke="#39444a" strokeWidth="3" />
        <circle cx="34" cy="30" r="6" fill="#18c376" />
        <path d="M34 10 V0 M22 10 V2 M46 10 V2" stroke="#39444a" strokeWidth="3" strokeLinecap="round" />
      </g>
      <text x="680" y="160" textAnchor="middle" fontSize="15" fontWeight="600" fill="#39444a">Home gateway</text>

      {/* Master node (switchboard) */}
      <g transform="translate(90,230)">
        <rect x="0" y="0" width="170" height="130" rx="18" fill="#fcfefd" stroke="#111c22" strokeWidth="3" />
        <rect x="18" y="18" width="134" height="52" rx="10" fill="#dffaea" stroke="#00a25e" strokeWidth="2.5" />
        <circle cx="38" cy="44" r="7" fill="#18c376" />
        <path d="M54 44 H120" stroke="#007c47" strokeWidth="3" strokeLinecap="round" />
        <circle cx="134" cy="44" r="6" fill="#111c22" />
        <text x="85" y="100" textAnchor="middle" fontSize="16" fontWeight="700" fill="#111c22">Master node</text>
        <text x="85" y="118" textAnchor="middle" fontSize="12.5" fill="#606b70">One per switchboard</text>
      </g>

      {/* Chain connector lines (solid = wired power+data) */}
      <g stroke="#00a25e" strokeWidth="4" strokeLinecap="round">
        <path d="M262 290 H340" />
        <path d="M430 290 H508" />
        <path d="M598 290 H676" />
      </g>
      <g fill="#18c376">
        <circle cx="262" cy="290" r="5" />
        <circle cx="340" cy="290" r="5" />
        <circle cx="430" cy="290" r="5" />
        <circle cx="508" cy="290" r="5" />
        <circle cx="598" cy="290" r="5" />
        <circle cx="676" cy="290" r="5" />
      </g>

      {/* Slave nodes */}
      {[340, 508, 676].map((x, i) => (
        <g key={x} transform={`translate(${x - 52},232)`}>
          <rect x="0" y="0" width="104" height="116" rx="16" fill="#fcfefd" stroke="#111c22" strokeWidth="2.5" />
          <rect x="14" y="16" width="76" height="40" rx="8" fill="#f3f8f6" stroke="#bcc7c2" strokeWidth="2" />
          <circle cx="30" cy="36" r="6" fill="#18c376" />
          <path d="M44 36 H78" stroke="#607570" strokeWidth="2.5" strokeLinecap="round" />
          <text x="52" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111c22">Slave {i + 1}</text>
          <text x="52" y="98" textAnchor="middle" fontSize="11" fill="#848e93">Relay + switch</text>
        </g>
      ))}

      <text x="450" y="395" textAnchor="middle" fontSize="13" fill="#848e93">
        Up to 7 slave nodes per master, snapped in via magnetic chain connectors
      </text>
    </svg>
  );
}
