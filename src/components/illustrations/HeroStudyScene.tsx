export function HeroStudyScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 190"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse
        cx="260"
        cy="102"
        rx="242"
        ry="76"
        fill="#1f63d6"
        opacity="0.16"
      />
      <ellipse
        cx="118"
        cy="58"
        rx="72"
        ry="44"
        fill="#4488f5"
        opacity="0.13"
      />
      <circle cx="438" cy="34" r="30" fill="#9ac2ff" opacity="0.12" />

      <g className="study-board">
        <rect
          x="190"
          y="14"
          width="150"
          height="92"
          rx="14"
          fill="#f7f2e8"
          stroke="#9ac2ff"
          strokeWidth="2.5"
        />
        <rect x="246" y="7" width="38" height="10" rx="5" fill="#6fa6ff" />
        <text
          x="265"
          y="45"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="17"
          fontWeight="800"
          fill="#1547a0"
        >
          2x + 3 = 11
        </text>
        <text
          x="236"
          y="66"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="12"
          fontWeight="700"
          fill="#4c5868"
        >
          2x = 8
        </text>
        <text
          x="221"
          y="82"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="12"
          fontWeight="700"
          fill="#1547a0"
        >
          x = 4
        </text>
        <circle cx="314" cy="77" r="10" fill="#1f63d6" />
        <path
          d="m309 77 3.6 3.6 6.4-7.2"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className="study-tutor">
        <circle cx="107" cy="64" r="10" fill="#2a2230" />
        <path
          d="M109 80c0-19 11-29 26-29 14 0 24 10 24 25-8-6-16-9-25-9-10 0-18 4-25 13Z"
          fill="#2a2230"
        />
        <circle cx="109" cy="86" r="5.5" fill="#e3a077" />
        <circle cx="132" cy="82" r="22" fill="#f2b78e" />
        <circle cx="125" cy="82" r="6.2" fill="#fff" opacity="0.72" />
        <circle cx="139" cy="82" r="6.2" fill="#fff" opacity="0.72" />
        <circle cx="125" cy="82" r="6.2" fill="none" stroke="#1547a0" strokeWidth="1.8" />
        <circle cx="139" cy="82" r="6.2" fill="none" stroke="#1547a0" strokeWidth="1.8" />
        <path d="M131.2 82h1.6" stroke="#1547a0" strokeWidth="1.8" />
        <g className="study-blink-a">
          <circle cx="126" cy="82.5" r="1.9" fill="#1f2430" />
          <circle cx="138" cy="82.5" r="1.9" fill="#1f2430" />
        </g>
        <path
          d="M126 94q5 4 10 0"
          fill="none"
          stroke="#9b4b3a"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <ellipse cx="117" cy="91" rx="3.6" ry="2" fill="#ff9d8a" opacity="0.5" />
        <ellipse cx="146" cy="91" rx="3.6" ry="2" fill="#ff9d8a" opacity="0.5" />

        <rect x="125" y="100" width="13" height="14" rx="5" fill="#e3a077" />
        <path
          d="M90 149v-15c0-17 17-29 41-29s41 12 41 29v15Z"
          fill="#4488f5"
        />
        <path
          d="M118 109l13 15 13-15"
          fill="none"
          stroke="#eef5ff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M94 127c-3 7 0 13 6 17"
          fill="none"
          stroke="#2f74e8"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M166 131c14-4 25-16 29-29"
          fill="none"
          stroke="#4488f5"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <line
          x1="199"
          y1="99"
          x2="226"
          y2="68"
          stroke="#f4b740"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="196" cy="102" r="7.5" fill="#f2b78e" />
      </g>

      <g className="study-student">
        <path
          d="M380 94c0-14 9-24 21-24 11 0 19 7 20 19-5-4-10-6-16-6-10 0-18 4-25 11Z"
          fill="#242031"
        />
        <path
          d="M381 90c4-15 13-23 25-23 5 0 10 2 14 6-9-2-18 1-26 8-5 4-9 7-13 9Z"
          fill="#3a3044"
        />
        <circle cx="381" cy="99" r="5" fill="#e3a077" />
        <circle cx="399" cy="95" r="19" fill="#f2b78e" />
        <g className="study-blink-b">
          <circle cx="392" cy="94" r="2" fill="#1f2430" />
          <circle cx="406" cy="94" r="2" fill="#1f2430" />
          <circle cx="391.4" cy="93.2" r="0.7" fill="#fff" />
          <circle cx="405.4" cy="93.2" r="0.7" fill="#fff" />
        </g>
        <path
          d="M394 103q6 5 12 0"
          fill="none"
          stroke="#9b4b3a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="386" cy="101" rx="3.4" ry="1.9" fill="#ff9d8a" opacity="0.5" />
        <ellipse cx="413" cy="101" rx="3.4" ry="1.9" fill="#ff9d8a" opacity="0.5" />

        <rect x="393" y="111" width="12" height="13" rx="5" fill="#e3a077" />
        <path
          d="M362 149v-14c0-12 14-21 37-21s37 9 37 21v14Z"
          fill="#f7c948"
        />
        <path
          d="M390 117l9 9 9-9"
          fill="none"
          stroke="#fff3c4"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M370 130c-7 5-9 11-5 17"
          fill="none"
          stroke="#e0ad2e"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <g className="study-wave">
          <path
            d="M428 130c13-6 20-18 20-31"
            fill="none"
            stroke="#f7c948"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <circle cx="448" cy="95" r="7.5" fill="#f2b78e" />
        </g>
        <g
          className="study-wave-marks"
          fill="none"
          stroke="#9ac2ff"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M463 88q5 2 8 6" />
          <path d="M462 101q5-1 9 1" />
        </g>
      </g>

      <g className="study-desk">
        <rect x="38" y="142" width="444" height="13" rx="6.5" fill="#1f63d6" />
        <rect
          x="38"
          y="142"
          width="444"
          height="4.5"
          rx="2.25"
          fill="#6fa6ff"
          opacity="0.65"
        />
        <rect x="50" y="155" width="420" height="17" rx="7" fill="#0e357c" />
        <rect
          x="38"
          y="176"
          width="444"
          height="4"
          rx="2"
          fill="#090c11"
          opacity="0.28"
        />
      </g>

      <g className="study-desk-items">
        <g>
          <rect x="46" y="133" width="40" height="9" rx="3" fill="#f7c948" />
          <rect x="51" y="125" width="33" height="8" rx="3" fill="#eef5ff" />
          <rect x="48" y="117" width="35" height="8" rx="3" fill="#6fa6ff" />
        </g>

        <g>
          <rect x="220" y="134" width="82" height="8" rx="4" fill="#0e357c" />
          <rect
            x="226"
            y="102"
            width="70"
            height="44"
            rx="7"
            fill="#f7f2e8"
            stroke="#1547a0"
            strokeWidth="3"
          />
          <rect x="233" y="109" width="56" height="30" rx="4" fill="#dbe9ff" />
          <text
            x="261"
            y="131"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="17"
            fontWeight="800"
            fill="#1f63d6"
          >
            A+
          </text>
        </g>

        <g>
          <rect x="322" y="132" width="36" height="10" rx="3" fill="#f7c948" />
          <rect x="326" y="124" width="30" height="8" rx="3" fill="#eef5ff" />
          <rect x="320" y="116" width="35" height="8" rx="3" fill="#6fa6ff" />
        </g>
      </g>

      <g transform="translate(66 51) rotate(-7)">
        <g className="study-float-a">
          <rect
            x="-21"
            y="-21"
            width="42"
            height="42"
            rx="12"
            fill="#eef5ff"
            stroke="#9ac2ff"
            strokeWidth="2"
          />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="24"
            fontWeight="800"
            fill="#1f63d6"
          >
            π
          </text>
        </g>
      </g>

      <g transform="translate(450 53) rotate(8)">
        <g className="study-float-b">
          <circle r="25" fill="#f7f2e8" opacity="0.95" />
          <g
            fill="none"
            stroke="#4488f5"
            strokeWidth="2.8"
            transform="translate(0 2)"
          >
            <ellipse rx="15" ry="6.5" />
            <ellipse rx="15" ry="6.5" transform="rotate(60)" />
            <ellipse rx="15" ry="6.5" transform="rotate(120)" />
          </g>
          <circle cy="2" r="4.3" fill="#f4b740" />
        </g>
      </g>

      <g transform="translate(342 28) rotate(6)">
        <g className="study-float-c">
          <rect
            x="-19"
            y="-15"
            width="38"
            height="30"
            rx="9"
            fill="#f4b740"
            stroke="#ffd98a"
            strokeWidth="2"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="13"
            fontWeight="800"
            fill="#3b2a05"
          >
            1:1
          </text>
        </g>
      </g>

      <g fill="#f4b740">
        <path
          className="study-spark-a"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(172 35) scale(0.85)"
        />
        <path
          className="study-spark-b"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(488 96) scale(0.7)"
          fill="#9ac2ff"
        />
        <path
          className="study-spark-a"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(314 18) scale(0.6)"
          fill="#9ac2ff"
        />
        <path
          className="study-spark-b"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(30 108) scale(0.6)"
        />
      </g>
    </svg>
  );
}
