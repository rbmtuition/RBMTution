type PaperPlaneSuccessProps = {
  className?: string;
};

const sparkle = "M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z";

export function PaperPlaneSuccess({ className }: PaperPlaneSuccessProps) {
  return (
    <svg
      viewBox="0 0 240 130"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="132" cy="68" rx="98" ry="50" fill="#eef4ff" />
      <circle cx="196" cy="86" r="25" fill="#f8fbff" />
      <circle cx="47" cy="30" r="20" fill="#fff4dd" />

      <g className="plane-cloud plane-cloud-a" fill="#ffffff" opacity="0.9">
        <rect x="62" y="36" width="52" height="17" rx="8.5" />
        <circle cx="79" cy="36" r="11" />
        <circle cx="97" cy="34" r="14" />
      </g>
      <g className="plane-cloud plane-cloud-b" fill="#ffffff" opacity="0.78">
        <rect x="26" y="58" width="40" height="13" rx="6.5" />
        <circle cx="42" cy="57" r="9" />
      </g>

      <g className="plane-envelope">
        <g transform="translate(24 84)">
          <rect
            x="0"
            y="0"
            width="38"
            height="27"
            rx="6"
            fill="#ffffff"
            stroke="#8fb8f5"
            strokeWidth="2"
          />
          <path
            d="M3 5 19 17 35 5"
            fill="none"
            stroke="#1f63d6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="1" r="8" fill="#f4b740" stroke="#ffffff" strokeWidth="2" />
          <path
            d="m32.5 1 2.4 2.4 4.1-4.4"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      <path
        className="plane-trail"
        d="M62 96 C88 96 82 68 108 69 C138 70 139 44 165 41"
        fill="none"
        stroke="#9ac2ff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="5 9"
      />

      <g className="plane-flight">
        <g className="plane-bob">
          <g transform="translate(153 30) rotate(-8)">
            <path
              d="M72-16 0-26 28-2Z"
              fill="#ffffff"
              stroke="#1f63d6"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M72-16 28-2 21 22Z"
              fill="#6fa6ff"
              stroke="#1f63d6"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M28-2 40 7 36-2Z"
              fill="#dbe9ff"
              stroke="#1f63d6"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>

      <g className="plane-sparkles">
        <path
          className="plane-sparkle plane-sparkle-a"
          d={sparkle}
          transform="translate(48 22) scale(0.85)"
          fill="#f4b740"
        />
        <path
          className="plane-sparkle plane-sparkle-b"
          d={sparkle}
          transform="translate(219 64) scale(0.68)"
          fill="#6fa6ff"
        />
        <path
          className="plane-sparkle plane-sparkle-c"
          d={sparkle}
          transform="translate(102 17) scale(0.55)"
          fill="#f4b740"
        />
        <circle cx="184" cy="24" r="3" fill="#f4b740" />
        <circle cx="212" cy="92" r="2.6" fill="#9ac2ff" />
      </g>
    </svg>
  );
}
