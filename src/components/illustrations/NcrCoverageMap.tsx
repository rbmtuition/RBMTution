const PIN_SHAPE =
  "M0 0C-3-8-14-16-14-27a14 14 0 1 1 28 0C14-16 3-8 0 0Z";

type CityPin = {
  name: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  labelWidth: number;
  color: string;
  halo?: boolean;
};

const cityPins: CityPin[] = [
  {
    name: "Delhi",
    x: 134,
    y: 100,
    labelX: 134,
    labelY: 118,
    labelWidth: 64,
    color: "#1f63d6",
    halo: true,
  },
  {
    name: "Ghaziabad",
    x: 282,
    y: 92,
    labelX: 354,
    labelY: 72,
    labelWidth: 104,
    color: "#f0ad2c",
  },
  {
    name: "Noida",
    x: 252,
    y: 146,
    labelX: 252,
    labelY: 164,
    labelWidth: 70,
    color: "#4488f5",
    halo: true,
  },
  {
    name: "Greater Noida",
    x: 322,
    y: 172,
    labelX: 344,
    labelY: 192,
    labelWidth: 126,
    color: "#6fa6ff",
  },
  {
    name: "Gurgaon",
    x: 92,
    y: 152,
    labelX: 82,
    labelY: 171,
    labelWidth: 86,
    color: "#e8836b",
  },
  {
    name: "Faridabad",
    x: 182,
    y: 184,
    labelX: 182,
    labelY: 203,
    labelWidth: 96,
    color: "#2f9e8f",
  },
];

function MapTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-1.5" y="0" width="3" height="8" rx="1.5" fill="#9b7a58" />
      <circle cy="-2" r="7" fill="#8fd1b3" />
      <circle cx="-5" cy="1" r="5" fill="#5bb99a" />
      <circle cx="5" cy="1" r="5" fill="#72c4a8" />
    </g>
  );
}

export function NcrCoverageMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 280"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="62" cy="46" r="42" fill="#dbe9ff" opacity="0.7" />
      <circle cx="386" cy="92" r="36" fill="#fff3d6" opacity="0.8" />

      <path
        d="M70 142C56 104 82 68 124 58 160 28 216 28 250 48 294 30 350 48 372 84 404 102 410 148 382 174 356 204 292 208 254 198 214 220 154 214 126 194 90 196 58 172 70 142Z"
        fill="#fff"
        stroke="#c9dcff"
        strokeWidth="2"
      />

      <path
        d="M178 30c16 24-12 38 4 60 14 20-10 32 6 52 8 12 2 24 4 36"
        fill="none"
        stroke="#bcd7ff"
        strokeWidth="11"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M178 30c16 24-12 38 4 60 14 20-10 32 6 52 8 12 2 24 4 36"
        fill="none"
        stroke="#eaf4ff"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
      />

      <g
        fill="none"
        stroke="#9ac2ff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="2 7"
      >
        <path className="ncr-route" d="M122 138C106 142 92 146 82 150" />
        <path className="ncr-route" d="M150 108C190 92 232 88 266 90" />
        <path className="ncr-route" d="M152 116C182 126 212 134 238 140" />
        <path className="ncr-route" d="M264 142C282 152 298 160 312 168" />
        <path className="ncr-route" d="M142 128C154 148 164 164 174 176" />
        <path className="ncr-route" d="M270 106C266 120 260 130 256 138" />
      </g>

      <MapTree x={76} y={100} />
      <MapTree x={352} y={130} scale={1.1} />
      <MapTree x={148} y={52} scale={0.85} />
      <MapTree x={376} y={168} scale={0.9} />

      <g transform="translate(42 44)">
        <circle
          r="16"
          fill="#fff"
          opacity="0.9"
          stroke="#c9dcff"
          strokeWidth="1.5"
        />
        <path
          d="M0 -10 3 -1 10 0 3 2 0 11 -3 2 -10 0 -3 -1Z"
          fill="#9ac2ff"
        />
        <path d="M0 -10 3 -1 0 0Z" fill="#1f63d6" />
        <path d="M0 11 -3 2 0 0Z" fill="#e8836b" />
      </g>

      <g className="ncr-pins">
        {cityPins.map((city) => (
          <g key={city.name} className="ncr-city">
            <g transform={`translate(${city.x} ${city.y})`}>
              {city.halo ? (
                <circle
                  className="ncr-halo"
                  cy="-27"
                  r="18"
                  fill="none"
                  stroke={city.color}
                  strokeWidth="2"
                />
              ) : null}
              <path
                d={PIN_SHAPE}
                fill={city.color}
                stroke="#fff"
                strokeWidth="3"
              />
              <circle cy="-27" r="5.5" fill="#fff" />
              <circle cy="-27" r="2.4" fill={city.color} />
            </g>

            <g transform={`translate(${city.labelX} ${city.labelY})`}>
              <rect
                x={-city.labelWidth / 2}
                y="-11"
                width={city.labelWidth}
                height="22"
                rx="11"
                fill="#fff"
                stroke="#d7e4fa"
                strokeWidth="1.4"
              />
              <circle
                cx={-city.labelWidth / 2 + 11.5}
                r="3.4"
                fill={city.color}
              />
              <text
                x={-city.labelWidth / 2 + 21}
                y="4.2"
                fontFamily="Arial, Helvetica, sans-serif"
                fontSize="12"
                fontWeight="800"
                fill="#0f2b5c"
              >
                {city.name}
              </text>
            </g>
          </g>
        ))}
      </g>

      <g className="ncr-skyline">
        <rect x="0" y="264" width="440" height="16" fill="#dbe9ff" />

        <rect x="18" y="238" width="32" height="26" rx="3" fill="#cfe2ff" />
        <rect x="54" y="224" width="24" height="40" rx="3" fill="#9ac2ff" />
        <rect x="82" y="244" width="22" height="20" rx="3" fill="#bcd7ff" />

        <rect x="108" y="256" width="82" height="8" rx="2" fill="#9ac2ff" />
        <rect x="116" y="234" width="66" height="24" rx="3" fill="#bcd7ff" />
        <rect x="112" y="228" width="74" height="7" rx="3.5" fill="#9ac2ff" />
        <path d="M138 258v-12a11 11 0 0 1 22 0v12Z" fill="#f6faff" />

        <rect x="192" y="238" width="30" height="26" rx="3" fill="#cfe2ff" />
        <rect x="226" y="218" width="22" height="46" rx="3" fill="#6fa6ff" />
        <rect x="252" y="232" width="26" height="32" rx="3" fill="#bcd7ff" />

        <path d="M286 264l5-42h12l5 42Z" fill="#6fa6ff" />
        <circle cx="297" cy="219" r="5" fill="#4488f5" />
        <rect x="287" y="228" width="20" height="4" rx="2" fill="#4488f5" />
        <rect x="283" y="238" width="28" height="4" rx="2" fill="#4488f5" />
        <rect x="281" y="249" width="32" height="4" rx="2" fill="#4488f5" />

        <rect x="328" y="226" width="28" height="38" rx="3" fill="#9ac2ff" />
        <rect x="336" y="216" width="16" height="48" rx="3" fill="#4488f5" />
        <rect x="364" y="236" width="26" height="28" rx="3" fill="#cfe2ff" />
        <rect x="394" y="228" width="28" height="36" rx="3" fill="#bcd7ff" />
        <rect x="424" y="244" width="14" height="20" rx="3" fill="#cfe2ff" />

        <g fill="#fff" opacity="0.6">
          <rect x="24" y="244" width="5" height="4" rx="1" />
          <rect x="34" y="244" width="5" height="4" rx="1" />
          <rect x="60" y="232" width="5" height="5" rx="1" />
          <rect x="68" y="242" width="5" height="5" rx="1" />
          <rect x="232" y="226" width="4" height="5" rx="1" />
          <rect x="240" y="236" width="4" height="5" rx="1" />
          <rect x="258" y="240" width="5" height="4" rx="1" />
          <rect x="368" y="244" width="5" height="4" rx="1" />
          <rect x="400" y="236" width="5" height="4" rx="1" />
          <rect x="410" y="246" width="5" height="4" rx="1" />
        </g>

        <circle cx="108" cy="260" r="7" fill="#8fd1b3" />
        <circle cx="118" cy="262" r="5" fill="#5bb99a" />
        <circle cx="386" cy="261" r="7" fill="#8fd1b3" />
        <circle cx="396" cy="263" r="5" fill="#5bb99a" />
      </g>
    </svg>
  );
}
