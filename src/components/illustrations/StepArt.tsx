type StepArtProps = {
  step: 1 | 2 | 3 | 4;
  className?: string;
};

function MiniStar({
  x,
  y,
  size,
  fill = "#f4b740",
  className,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  className?: string;
}) {
  return (
    <path
      className={className}
      d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
      transform={`translate(${x} ${y}) scale(${size})`}
      fill={fill}
    />
  );
}

function ShareArt() {
  return (
    <>
      <circle cx="44" cy="38" r="31" fill="#4488f5" opacity="0.14" />
      <g className="step-bubble-a">
        <rect x="2" y="16" width="24" height="15" rx="7.5" fill="#6fa6ff" />
        <path d="m10 30-1 6 6-4Z" fill="#6fa6ff" />
        <g fill="#fff">
          <circle cx="9.5" cy="23.5" r="1.4" />
          <circle cx="14" cy="23.5" r="1.4" />
          <circle cx="18.5" cy="23.5" r="1.4" />
        </g>
      </g>
      <g className="step-bubble-b">
        <rect x="61" y="43" width="25" height="15" rx="7.5" fill="#f4b740" />
        <path d="m73 57 5 6 1-7Z" fill="#f4b740" />
        <g fill="#1547a0">
          <circle cx="68.5" cy="50.5" r="1.4" />
          <circle cx="73.5" cy="50.5" r="1.4" />
          <circle cx="78.5" cy="50.5" r="1.4" />
        </g>
      </g>
      <rect
        x="28"
        y="6"
        width="34"
        height="59"
        rx="9"
        fill="#f7f2e8"
        stroke="#9ac2ff"
        strokeWidth="2"
      />
      <rect x="32" y="12" width="26" height="43" rx="5" fill="#dbe9ff" />
      <rect x="39" y="9" width="12" height="2.5" rx="1.25" fill="#9ac2ff" />
      <circle cx="45" cy="59.5" r="2" fill="#9ac2ff" />
      <rect x="35" y="17" width="18" height="9" rx="4.5" fill="#4488f5" />
      <g fill="#fff">
        <circle cx="39" cy="21.5" r="1.1" />
        <circle cx="43" cy="21.5" r="1.1" />
        <circle cx="47" cy="21.5" r="1.1" />
      </g>
      <rect x="40" y="30" width="15" height="8" rx="4" fill="#f7c948" />
      <g fill="#1547a0">
        <circle cx="44" cy="34" r="1" />
        <circle cx="47.5" cy="34" r="1" />
        <circle cx="51" cy="34" r="1" />
      </g>
      <rect x="36" y="42" width="12" height="7" rx="3.5" fill="#fff" />
    </>
  );
}

function MeetArt() {
  return (
    <>
      <circle cx="44" cy="38" r="31" fill="#4488f5" opacity="0.14" />

      <path
        d="M12 67V55c0-10 8-16 18-16s18 6 18 16v12Z"
        fill="#4488f5"
      />
      <path
        d="M25 42l5 7 5-7"
        fill="none"
        stroke="#eef5ff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="21" r="5" fill="#2a2230" />
      <circle cx="30" cy="27" r="11.5" fill="#f2b78e" />
      <path
        d="M19 25c0-9 5-14 12-14 6 0 10 4 11 10-4-3-7-4-12-4-4 0-8 2-11 8Z"
        fill="#2a2230"
      />
      <circle cx="26.5" cy="27" r="1.7" fill="#1f2430" />
      <circle cx="33.5" cy="27" r="1.7" fill="#1f2430" />
      <path
        d="M27 32.5q3.5 3 7 0"
        fill="none"
        stroke="#9b4b3a"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <path
        d="M44 67V56c0-9 7-15 16-15s16 6 16 15v11Z"
        fill="#f7c948"
      />
      <path
        d="M55 45l5 6 5-6"
        fill="none"
        stroke="#fff3c4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="35" r="9.5" fill="#f2b78e" />
      <path
        d="M51 34c0-8 4-13 10-13s9 4 9 11c-3-3-6-4-10-4-4 0-7 2-9 6Z"
        fill="#242031"
      />
      <circle cx="57" cy="35.5" r="1.5" fill="#1f2430" />
      <circle cx="63" cy="35.5" r="1.5" fill="#1f2430" />
      <path
        d="M57 40q3 2.5 6 0"
        fill="none"
        stroke="#9b4b3a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <circle cx="69" cy="13" r="9" fill="#f4b740" stroke="#f7f2e8" strokeWidth="2.5" />
      <MiniStar x={69} y={13} size={0.55} fill="#fff" className="step-spark" />
      <MiniStar x={53} y={10} size={0.45} fill="#9ac2ff" className="step-spark" />
    </>
  );
}

function PlanArt() {
  return (
    <>
      <circle cx="44" cy="38" r="31" fill="#4488f5" opacity="0.14" />
      <rect
        x="21"
        y="7"
        width="46"
        height="58"
        rx="9"
        fill="#f7f2e8"
        stroke="#9ac2ff"
        strokeWidth="2"
      />
      <path
        d="M30 7h28a9 9 0 0 1 9 9v8H21v-8a9 9 0 0 1 9-9Z"
        fill="#4488f5"
      />
      <rect x="28" y="13" width="24" height="3" rx="1.5" fill="#dbe9ff" opacity="0.85" />
      <g>
        <circle cx="31" cy="35" r="4" fill="#dbe9ff" />
        <path
          d="m29.2 35 1.4 1.4 2.3-2.6"
          fill="none"
          stroke="#1f63d6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="39" y="33.5" width="20" height="3" rx="1.5" fill="#bcd7ff" />
        <circle cx="31" cy="47" r="4" fill="#dbe9ff" />
        <path
          d="m29.2 47 1.4 1.4 2.3-2.6"
          fill="none"
          stroke="#1f63d6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="39" y="45.5" width="16" height="3" rx="1.5" fill="#bcd7ff" />
        <circle cx="31" cy="58" r="4" fill="#dbe9ff" />
        <rect x="39" y="56.5" width="18" height="3" rx="1.5" fill="#bcd7ff" />
      </g>
      <g transform="translate(78 15) rotate(25)">
        <g className="step-pencil">
          <rect x="-4" y="-5" width="8" height="6" rx="2" fill="#ff9d8a" />
          <rect x="-4" y="0" width="8" height="36" rx="2" fill="#f4b740" />
          <rect x="-4" y="1" width="8" height="3" fill="#9ac2ff" opacity="0.85" />
          <path d="m-4 36 4 10 4-10Z" fill="#f2b78e" />
          <path d="m-1.5 42 1.5 4 1.5-4Z" fill="#1f2430" />
        </g>
      </g>
    </>
  );
}

function ProgressArt() {
  return (
    <>
      <circle cx="44" cy="38" r="31" fill="#4488f5" opacity="0.14" />
      <rect
        x="13"
        y="15"
        width="62"
        height="49"
        rx="11"
        fill="#f7f2e8"
        stroke="#9ac2ff"
        strokeWidth="2"
      />
      <g>
        <rect className="step-bar step-bar-1" x="23" y="41" width="8" height="14" rx="3" fill="#bcd7ff" />
        <rect className="step-bar step-bar-2" x="36" y="33" width="8" height="22" rx="3" fill="#6fa6ff" />
        <rect className="step-bar step-bar-3" x="49" y="25" width="8" height="30" rx="3" fill="#4488f5" />
      </g>
      <path
        d="M23 33c12-1 21-6 28-14"
        fill="none"
        stroke="#f4b740"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="m45 19 7-1-1 7"
        fill="none"
        stroke="#f4b740"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="71" cy="14" r="9" fill="#f4b740" stroke="#f7f2e8" strokeWidth="2.5" />
      <MiniStar x={71} y={14} size={0.55} fill="#fff" className="step-spark" />
    </>
  );
}

export function StepArt({ step, className }: StepArtProps) {
  return (
    <svg
      viewBox="0 0 88 72"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {step === 1 ? <ShareArt /> : null}
      {step === 2 ? <MeetArt /> : null}
      {step === 3 ? <PlanArt /> : null}
      {step === 4 ? <ProgressArt /> : null}
    </svg>
  );
}
