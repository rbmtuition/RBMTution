type MascotPose = "wave" | "search" | "celebrate" | "point";

type StudyBuddyMascotProps = {
  pose?: MascotPose;
  className?: string;
};

const sparkle = "M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z";

export function StudyBuddyMascot({
  pose = "wave",
  className,
}: StudyBuddyMascotProps) {
  const celebrating = pose === "celebrate";
  const searching = pose === "search";
  const pointing = pose === "point";

  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="90" cy="166" rx="44" ry="7" fill="#0e131b" opacity="0.14" />

      <g className="buddy-bob">
        {celebrating ? (
          <g className="buddy-confetti">
            <circle cx="25" cy="42" r="4" fill="#f4b740" />
            <rect
              x="147"
              y="34"
              width="8"
              height="8"
              rx="2"
              fill="#6fa6ff"
              transform="rotate(24 151 38)"
            />
            <rect
              x="34"
              y="83"
              width="7"
              height="7"
              rx="2"
              fill="#ff9d8a"
              transform="rotate(-18 37.5 86.5)"
            />
            <circle cx="153" cy="92" r="3.5" fill="#9ac2ff" />
            <rect
              x="118"
              y="14"
              width="6"
              height="6"
              rx="1.5"
              fill="#f4b740"
              transform="rotate(38 121 17)"
            />
          </g>
        ) : null}

        <g className="buddy-sparkles" fill="#f4b740">
          {celebrating ? (
            <>
              <path d={sparkle} transform="translate(27 28) scale(1.1)" />
              <path d={sparkle} transform="translate(153 52) scale(0.85)" />
              <path d={sparkle} transform="translate(20 112) scale(0.7)" />
              <path d={sparkle} transform="translate(163 125) scale(0.75)" />
            </>
          ) : null}
          {searching ? (
            <path
              d={sparkle}
              transform="translate(152 48) scale(0.8)"
              fill="#9ac2ff"
            />
          ) : null}
        </g>

        {celebrating ? (
          <path
            className="buddy-wing-cheer-left"
            d="M42 92c-17-9-27-27-22-43 15 6 24 21 27 37Z"
            fill="#1f63d6"
          />
        ) : (
          <path
            className="buddy-wing-rest"
            d="M42 92c-16 8-18 31-5 45 11-7 15-21 13-37Z"
            fill="#1f63d6"
          />
        )}

        {pointing ? (
          <path
            className="buddy-wing-point"
            d="M137 92c17-2 31 2 39 9-9 9-25 11-39 5Z"
            fill="#1f63d6"
          />
        ) : null}

        {pose === "wave" ? (
          <path
            className="buddy-wing-wave"
            d="M137 92c16-8 27-25 24-41-15 4-25 19-29 35Z"
            fill="#1f63d6"
          />
        ) : null}

        {celebrating ? (
          <path
            className="buddy-wing-cheer-right"
            d="M138 92c17-9 27-27 22-43-15 6-24 21-27 37Z"
            fill="#1f63d6"
          />
        ) : null}

        <path
          d="M90 34c33 0 56 25 56 62 0 38-23 65-56 65s-56-27-56-65c0-37 23-62 56-62Z"
          fill="#2f74e8"
        />

        <ellipse cx="90" cy="119" rx="34" ry="39" fill="#eef5ff" />
        <g
          fill="none"
          stroke="#bcd7ff"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <path d="M76 112q7 7 14 0" />
          <path d="M90 112q7 7 14 0" />
          <path d="M69 124q7 7 14 0" />
          <path d="M83 124q7 7 14 0" />
          <path d="M97 124q7 7 14 0" />
          <path d="M78 136q6 6 12 0" />
          <path d="M91 136q6 6 12 0" />
        </g>

        <g fill="#f4b740">
          <ellipse cx="70" cy="160" rx="15" ry="7" />
          <ellipse cx="110" cy="160" rx="15" ry="7" />
        </g>
        <g
          fill="none"
          stroke="#d9921e"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M60 162v4" />
          <path d="M68 163v4" />
          <path d="M100 163v4" />
          <path d="M108 163v4" />
          <path d="M116 162v4" />
        </g>

        {searching ? (
          <path
            d="M137 108c9 4 12 15 4 23-9-2-14-9-15-17Z"
            fill="#1f63d6"
          />
        ) : null}

        <ellipse
          cx="70"
          cy="85"
          rx="19"
          ry="20"
          fill="#f7fbff"
          stroke="#bcd7ff"
          strokeWidth="1.6"
        />
        <ellipse
          cx="110"
          cy="85"
          rx="19"
          ry="20"
          fill="#f7fbff"
          stroke="#bcd7ff"
          strokeWidth="1.6"
        />

        {celebrating ? (
          <g
            fill="none"
            stroke="#16233d"
            strokeWidth="3.4"
            strokeLinecap="round"
          >
            <path d="M61 86q9-10 18 0" />
            <path d="M101 86q9-10 18 0" />
          </g>
        ) : (
          <>
            <g fill="#10203a">
              <circle
                cx={searching ? 75 : 72}
                cy={searching ? 89 : 86}
                r="8.5"
              />
              <circle
                cx={searching ? 111 : 108}
                cy={searching ? 89 : 86}
                r="8.5"
              />
            </g>
            <g fill="#fff">
              <circle
                cx={searching ? 72 : 69}
                cy={searching ? 86 : 83}
                r="2.6"
              />
              <circle
                cx={searching ? 108 : 105}
                cy={searching ? 86 : 83}
                r="2.6"
              />
              <circle
                cx={searching ? 78 : 75}
                cy={searching ? 92 : 89}
                r="1.2"
              />
              <circle
                cx={searching ? 114 : 111}
                cy={searching ? 92 : 89}
                r="1.2"
              />
            </g>
            <g
              className="buddy-lids"
              opacity="0"
              fill="none"
              stroke="#16233d"
              strokeWidth="3.2"
              strokeLinecap="round"
            >
              <path d="M58 87q12 10 24 0" />
              <path d="M98 87q12 10 24 0" />
            </g>
          </>
        )}

        <ellipse cx="53" cy="104" rx="7" ry="4" fill="#ff9d8a" opacity="0.5" />
        <ellipse cx="127" cy="104" rx="7" ry="4" fill="#ff9d8a" opacity="0.5" />

        <path d="M90 92 81 104c4 5 14 5 18 0Z" fill="#f4b740" />
        <path d="M90 103l-5 6c3 3 7 3 10 0Z" fill="#e09a28" />

        <path
          d="M56 48c10-9 58-9 68 0l4 15c-19-7-57-7-76 0Z"
          fill="#1547a0"
        />
        <path
          d="M90 8 156 36 90 62 24 36Z"
          fill="#1f63d6"
          stroke="#1547a0"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M90 16 137 36 90 55 43 36Z" fill="#4488f5" opacity="0.55" />
        <circle cx="90" cy="36" r="4.5" fill="#f4b740" />
        <g className="buddy-tassel">
          <path
            d="M90 36c24-2 47 3 59 9"
            fill="none"
            stroke="#f4b740"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M149 45v13"
            stroke="#f4b740"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M143 58h12l4 17h-20Z" fill="#f4b740" />
        </g>

        {searching ? (
          <g className="buddy-magnifier">
            <path
              d="M122 126l31 30"
              stroke="#1547a0"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle
              cx="111"
              cy="113"
              r="24"
              fill="#dbe9ff"
              fillOpacity="0.82"
              stroke="#1547a0"
              strokeWidth="6.5"
            />
            <path
              d="M96 104a19 19 0 0 1 13-10"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
}
