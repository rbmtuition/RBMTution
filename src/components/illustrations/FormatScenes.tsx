import { Home, Monitor } from "lucide-react";

function HomeTuitionArt() {
  return (
    <svg
      viewBox="0 0 360 200"
      className="format-scene-svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="360" height="200" fill="#f8f2e6" />
      <circle cx="196" cy="34" r="56" fill="#fff3d6" opacity="0.6" />
      <rect y="162" width="360" height="38" fill="#eadbc0" />
      <ellipse cx="180" cy="178" rx="138" ry="13" fill="#d9c4a0" opacity="0.55" />

      <g>
        <rect x="274" y="14" width="62" height="52" rx="8" fill="#fffaf0" />
        <rect x="280" y="20" width="50" height="40" rx="4" fill="#cfe2ff" />
        <circle cx="316" cy="31" r="7.5" fill="#f7c948" />
        <g fill="#fff" opacity="0.88">
          <ellipse cx="295" cy="39" rx="9" ry="4.5" />
          <ellipse cx="302" cy="36.5" rx="6" ry="4" />
        </g>
        <rect x="303" y="20" width="4" height="40" fill="#fffaf0" />
        <rect x="280" y="38" width="50" height="4" fill="#fffaf0" />
        <rect x="270" y="64" width="70" height="6" rx="3" fill="#e9dcc3" />
      </g>

      <g transform="translate(54 38)">
        <circle r="15" fill="#fffaf0" stroke="#4488f5" strokeWidth="2.8" />
        <circle r="11.8" fill="#fff" opacity="0.7" />
        <line
          x1="0"
          y1="0"
          x2="3"
          y2="-5.5"
          stroke="#1547a0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          className="fmt-clock-hand"
          x1="0"
          y1="0"
          x2="0"
          y2="-8"
          stroke="#1547a0"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle r="2" fill="#f4b740" />
      </g>

      <g transform="translate(-6 0)">
        <g className="fmt-plant">
          <g
            fill="none"
            stroke="#439c82"
            strokeWidth="2.8"
            strokeLinecap="round"
          >
            <path d="M46 136v-30" />
            <path d="M46 124c-9-3-14-10-15-19" />
            <path d="M46 118c8-3 12-9 14-17" />
          </g>
          <ellipse
            cx="27"
            cy="106"
            rx="13"
            ry="6.5"
            transform="rotate(-32 27 106)"
            fill="#5bb99a"
          />
          <ellipse
            cx="64"
            cy="104"
            rx="13"
            ry="6.5"
            transform="rotate(28 64 104)"
            fill="#8fd1b3"
          />
          <ellipse
            cx="29"
            cy="89"
            rx="11"
            ry="6"
            transform="rotate(-52 29 89)"
            fill="#8fd1b3"
          />
          <ellipse
            cx="63"
            cy="88"
            rx="11"
            ry="6"
            transform="rotate(42 63 88)"
            fill="#5bb99a"
          />
          <ellipse cx="46" cy="82" rx="8" ry="14" fill="#3f9e84" />
        </g>
        <path d="M31 136h30l-4 24H35Z" fill="#e8836b" />
        <rect x="29" y="132" width="34" height="7" rx="3.5" fill="#f39c85" />
      </g>

      <g className="fmt-float-a">
        <path
          d="M160 24h48a13 13 0 0 1 13 13v4a13 13 0 0 1-13 13h-48a13 13 0 0 1-13-13v-4a13 13 0 0 1 13-13Z"
          fill="#fff"
          stroke="#9ac2ff"
          strokeWidth="2"
        />
        <text
          x="184"
          y="43.5"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="13"
          fontWeight="800"
          fill="#1547a0"
        >
          Aha!
        </text>
        <circle
          cx="214"
          cy="60"
          r="3.6"
          fill="#fff"
          stroke="#9ac2ff"
          strokeWidth="1.8"
        />
        <circle
          cx="221"
          cy="67"
          r="2.4"
          fill="#fff"
          stroke="#9ac2ff"
          strokeWidth="1.8"
        />
      </g>

      <g className="fmt-tutor">
        <circle cx="92" cy="64" r="9" fill="#2a2230" />
        <path
          d="M85 80c0-18 10-28 24-28 13 0 23 10 23 24-7-6-15-9-24-9-9 0-17 4-23 13Z"
          fill="#2a2230"
        />
        <circle cx="86" cy="84" r="4.5" fill="#e3a077" />
        <circle cx="108" cy="82" r="20" fill="#f2b78e" />
        <g className="fmt-blink-a">
          <circle cx="101" cy="81.5" r="2" fill="#1f2430" />
          <circle cx="113" cy="81.5" r="2" fill="#1f2430" />
        </g>
        <path
          d="M102 92q6 4 12 0"
          fill="none"
          stroke="#9b4b3a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="94" cy="90" rx="3.4" ry="1.9" fill="#ff9d8a" opacity="0.5" />
        <ellipse cx="122" cy="90" rx="3.4" ry="1.9" fill="#ff9d8a" opacity="0.5" />
        <rect x="101" y="99" width="14" height="14" rx="5" fill="#e3a077" />
        <path
          d="M68 158v-18c0-18 18-30 40-30s40 12 40 30v18Z"
          fill="#4488f5"
        />
        <path
          d="M98 110l10 13 10-13"
          fill="none"
          stroke="#fff3e6"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className="fmt-student">
        <path
          d="M231 92c0-14 9-24 21-24 11 0 20 7 21 18-5-4-11-6-18-6-10 0-18 4-24 12Z"
          fill="#242031"
        />
        <path
          d="M231 90c4-15 13-24 25-23 5 0 10 2 14 6-9-2-19 1-27 9-5 4-9 6-12 8Z"
          fill="#3a3044"
        />
        <circle cx="231" cy="96" r="4.6" fill="#e3a077" />
        <circle cx="250" cy="94" r="19" fill="#f2b78e" />
        <g className="fmt-blink-b">
          <circle cx="243" cy="93.5" r="2" fill="#1f2430" />
          <circle cx="255" cy="93.5" r="2" fill="#1f2430" />
        </g>
        <path
          d="M244 104q6 4 12 0"
          fill="none"
          stroke="#9b4b3a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="237" cy="102" rx="3.4" ry="1.9" fill="#ff9d8a" opacity="0.5" />
        <ellipse cx="262" cy="102" rx="3.4" ry="1.9" fill="#ff9d8a" opacity="0.5" />
        <rect x="244" y="110" width="12" height="13" rx="5" fill="#e3a077" />
        <path
          d="M216 158v-14c0-13 14-23 35-23s35 10 35 23v14Z"
          fill="#f7c948"
        />
        <path
          d="M240 118l9 10 9-10"
          fill="none"
          stroke="#fff3c4"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g>
        <rect x="48" y="150" width="264" height="12" rx="6" fill="#d99a5b" />
        <rect
          x="48"
          y="150"
          width="264"
          height="4"
          rx="2"
          fill="#edb678"
          opacity="0.85"
        />
        <rect x="58" y="161" width="244" height="6" rx="3" fill="#b97b43" />
        <rect x="76" y="166" width="9" height="24" rx="4" fill="#9a6433" />
        <rect x="275" y="166" width="9" height="24" rx="4" fill="#9a6433" />
      </g>

      <g>
        <rect x="184" y="140" width="52" height="12" rx="3" fill="#1f63d6" />
        <rect x="186" y="139" width="24" height="11" rx="2" fill="#fffdf7" />
        <rect x="210" y="139" width="24" height="11" rx="2" fill="#fffdf7" />
        <path
          d="M190 143h14M190 146h10M214 143h13M214 146h9"
          fill="none"
          stroke="#bcd7ff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M134 126c17 6 28 14 35 22"
          fill="none"
          stroke="#4488f5"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle cx="171" cy="148" r="7" fill="#f2b78e" />
        <path
          d="M228 130c-12 5-19 12-21 19"
          fill="none"
          stroke="#f7c948"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle cx="205" cy="150" r="6.8" fill="#f2b78e" />
        <line
          x1="170"
          y1="146"
          x2="188"
          y2="141"
          stroke="#f4b740"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </g>

      <g>
        <rect
          x="288"
          y="131"
          width="18"
          height="19"
          rx="4"
          fill="#eef5ff"
          stroke="#9ac2ff"
          strokeWidth="2"
        />
        <path
          d="M306 136c5 0 5 8 0 8"
          fill="none"
          stroke="#9ac2ff"
          strokeWidth="2"
        />
        <g
          className="fmt-steam"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        >
          <path d="M294 127c-3-4 2-6 0-10" />
          <path d="M301 127c-3-4 2-6 0-10" />
        </g>
      </g>

      <g fill="#f4b740">
        <path
          className="fmt-twinkle-a"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(248 50) scale(0.72)"
        />
        <path
          className="fmt-twinkle-b"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(338 92) scale(0.62)"
          fill="#6fa6ff"
        />
        <path
          className="fmt-twinkle-a"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(84 74) scale(0.56)"
          fill="#6fa6ff"
        />
      </g>
    </svg>
  );
}

function OnlineTuitionArt() {
  return (
    <svg
      viewBox="0 0 360 200"
      className="format-scene-svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="360" height="200" fill="#0c2452" />
      <circle cx="40" cy="24" r="52" fill="#1f63d6" opacity="0.32" />
      <circle cx="326" cy="112" r="58" fill="#4488f5" opacity="0.14" />
      <circle cx="298" cy="24" r="26" fill="#6fa6ff" opacity="0.16" />
      <rect y="152" width="360" height="48" fill="#081b40" />
      <rect y="152" width="360" height="3" fill="#1f63d6" opacity="0.5" />

      <g className="fmt-wifi" transform="translate(43 38)">
        <circle cy="10" r="2.8" fill="#9ac2ff" />
        <g
          fill="none"
          stroke="#9ac2ff"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <path className="fmt-wifi-arc-1" d="M-5.5 4.5a8 8 0 0 1 11 0" />
          <path className="fmt-wifi-arc-2" d="M-10.5 0a15 15 0 0 1 21 0" />
          <path className="fmt-wifi-arc-3" d="M-15.5-4.5a22 22 0 0 1 31 0" />
        </g>
      </g>

      <g transform="translate(43 90) rotate(-5)">
        <g className="fmt-float-b">
          <rect
            x="-23"
            y="-18"
            width="46"
            height="36"
            rx="11"
            fill="#f7f2e8"
            stroke="#9ac2ff"
            strokeWidth="2"
          />
          <text
            x="0"
            y="6"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="17"
            fontWeight="800"
            fill="#1f63d6"
          >
            A+
          </text>
        </g>
      </g>

      <ellipse cx="180" cy="142" rx="100" ry="12" fill="#4488f5" opacity="0.22" />

      <g>
        <rect
          x="86"
          y="26"
          width="188"
          height="114"
          rx="12"
          fill="#e9f2ff"
          stroke="#b9d2ff"
          strokeWidth="2.5"
        />
        <rect x="94" y="34" width="172" height="98" rx="7" fill="#0f3a7d" />

        <rect x="98" y="38" width="80" height="90" rx="8" fill="#dbe9ff" />
        <circle cx="138" cy="78" r="27" fill="#c5dcff" opacity="0.75" />
        <rect x="98" y="118" width="80" height="10" fill="#c5dcff" opacity="0.65" />

        <rect x="182" y="38" width="80" height="90" rx="8" fill="#fff3d6" />
        <circle cx="222" cy="80" r="27" fill="#ffe7b0" opacity="0.8" />
        <rect x="182" y="118" width="80" height="10" fill="#ffe7b0" opacity="0.7" />

        <g>
          <circle cx="118" cy="62" r="8" fill="#2a2230" />
          <path
            d="M116 82c0-14 8-23 19-23 10 0 18 8 18 20-5-5-11-7-19-7-7 0-13 3-18 10Z"
            fill="#2a2230"
          />
          <circle cx="132" cy="77" r="15.5" fill="#f2b78e" />
          <path
            d="M118 77c0-13 6-21 15-21s15 8 15 21"
            fill="none"
            stroke="#1547a0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="117.5" cy="79" r="4" fill="#1f63d6" />
          <circle cx="147" cy="79" r="4" fill="#1f63d6" />
          <path
            d="M118 83c0 6 4 8 9 7"
            fill="none"
            stroke="#1547a0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="128" cy="90" r="2" fill="#1547a0" />
          <g className="fmt-blink-a">
            <circle cx="126" cy="77.5" r="1.8" fill="#1f2430" />
            <circle cx="137" cy="77.5" r="1.8" fill="#1f2430" />
          </g>
          <path
            d="M126.5 86q4.5 3.5 9 0"
            fill="none"
            stroke="#9b4b3a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse cx="121" cy="84.5" rx="2.8" ry="1.6" fill="#ff9d8a" opacity="0.5" />
          <ellipse cx="142" cy="84.5" rx="2.8" ry="1.6" fill="#ff9d8a" opacity="0.5" />
          <rect x="126" y="91" width="11" height="11" rx="4" fill="#e3a077" />
          <path
            d="M104 128v-12c0-11 12-19 27-19s27 8 27 19v12Z"
            fill="#4488f5"
          />
          <path
            d="M122 98l9 10 9-10"
            fill="none"
            stroke="#fff3e6"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="fmt-wave">
            <path
              d="M155 110c7-5 11-11 13-17"
              fill="none"
              stroke="#4488f5"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="168" cy="92" r="5.6" fill="#f2b78e" />
          </g>
          <g
            className="fmt-wave-marks"
            fill="none"
            stroke="#6fa6ff"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M169 82q4 1 6 4" />
            <path d="M169 99q4-1 6-3" />
          </g>
        </g>

        <g>
          <path
            d="M207 80c0-12 8-21 18-21 10 0 18 6 19 16-5-4-10-5-16-5-8 0-15 4-21 10Z"
            fill="#242031"
          />
          <path
            d="M207 79c4-13 12-20 22-19 4 1 8 3 11 6-7-2-15 0-22 7-4 4-7 5-11 6Z"
            fill="#3a3044"
          />
          <circle cx="206.5" cy="86" r="4.2" fill="#e3a077" />
          <circle cx="224" cy="82" r="14.5" fill="#f2b78e" />
          <g className="fmt-blink-b">
            <circle cx="218.5" cy="81.5" r="1.8" fill="#1f2430" />
            <circle cx="229.5" cy="81.5" r="1.8" fill="#1f2430" />
          </g>
          <path
            d="M219.5 90.5q4.5 3.5 9 0"
            fill="none"
            stroke="#9b4b3a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse cx="213.5" cy="88.5" rx="2.8" ry="1.6" fill="#ff9d8a" opacity="0.5" />
          <ellipse cx="234.5" cy="88.5" rx="2.8" ry="1.6" fill="#ff9d8a" opacity="0.5" />
          <rect x="218" y="95" width="10" height="10" rx="4" fill="#e3a077" />
          <path
            d="M198 128v-11c0-10 11-18 26-18s26 8 26 18v11Z"
            fill="#f7c948"
          />
          <path
            d="M216 101l8 8 8-8"
            fill="none"
            stroke="#fff3c4"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <path d="M94 132h172" stroke="#1547a0" strokeWidth="2" opacity="0.55" />
      </g>

      <g>
        <path
          d="M64 140h232a7 7 0 0 1-7 12H71a7 7 0 0 1-7-12Z"
          fill="#dbe9ff"
        />
        <rect x="162" y="140" width="36" height="5" rx="2.5" fill="#b9d2ff" />
      </g>

      <g>
        <rect x="22" y="144" width="38" height="7" rx="2.5" fill="#f4b740" />
        <rect x="26" y="138" width="32" height="7" rx="2.5" fill="#eef5ff" />
        <rect x="24" y="132" width="34" height="7" rx="2.5" fill="#6fa6ff" />
      </g>

      <g>
        <ellipse cx="330" cy="154" rx="20" ry="5" fill="#081b40" opacity="0.55" />
        <path d="M319 152h22l-3 22h-16Z" fill="#e8836b" />
        <rect x="317" y="148" width="26" height="6" rx="3" fill="#f39c85" />
        <g
          className="fmt-leaves"
          fill="none"
          stroke="#5bb99a"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <path d="M330 150v-20" />
          <path d="M330 140c-7-2-10-7-11-12" />
          <path d="M330 136c6-2 9-7 10-12" />
        </g>
        <ellipse
          cx="317"
          cy="128"
          rx="9"
          ry="4.5"
          transform="rotate(-30 317 128)"
          fill="#5bb99a"
        />
        <ellipse
          cx="342"
          cy="124"
          rx="9"
          ry="4.5"
          transform="rotate(28 342 124)"
          fill="#8fd1b3"
        />
        <ellipse cx="330" cy="115" rx="5.5" ry="10" fill="#3f9e84" />
      </g>

      <g>
        <rect x="282" y="24" width="62" height="24" rx="12" fill="#fff" />
        <circle className="fmt-live-dot" cx="296" cy="36" r="3.6" fill="#e05252" />
        <text
          x="305"
          y="40"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="10.5"
          fontWeight="800"
          fill="#d94343"
          letterSpacing="0.06em"
        >
          LIVE
        </text>
      </g>

      <g className="fmt-float-c">
        <path
          d="M286 62h38a10 10 0 0 1 10 10v4a10 10 0 0 1-10 10h-8l6 8-13-8h-23a10 10 0 0 1-10-10v-4a10 10 0 0 1 10-10Z"
          fill="#1f63d6"
          stroke="#6fa6ff"
          strokeWidth="1.8"
        />
        <g fill="#eaf3ff">
          <circle className="fmt-chat-dot" cx="298" cy="72" r="2.2" />
          <circle className="fmt-chat-dot" cx="307" cy="72" r="2.2" />
          <circle className="fmt-chat-dot" cx="316" cy="72" r="2.2" />
        </g>
      </g>

      <g fill="#f4b740">
        <path
          className="fmt-twinkle-a"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(70 20) scale(0.7)"
        />
        <path
          className="fmt-twinkle-b"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(262 112) scale(0.55)"
          fill="#9ac2ff"
        />
        <path
          className="fmt-twinkle-a"
          d="M0 -8 2.3 -2.3 8 0 2.3 2.3 0 8 -2.3 2.3 -8 0 -2.3 -2.3Z"
          transform="translate(70 112) scale(0.5)"
          fill="#9ac2ff"
        />
      </g>
    </svg>
  );
}

export function FormatScenes() {
  return (
    <div
      className="format-scenes"
      role="group"
      aria-label="Home and online tuition at a glance"
    >
      <figure className="format-scene format-scene--home">
        <div className="format-scene-art">
          <HomeTuitionArt />
        </div>
        <figcaption className="format-scene-caption">
          <span className="format-scene-icon" aria-hidden="true">
            <Home className="ico" />
          </span>
          <span>
            <strong>Home tuition</strong>
            <small>One-to-one, in person at your home</small>
          </span>
        </figcaption>
      </figure>

      <figure className="format-scene format-scene--online">
        <div className="format-scene-art">
          <OnlineTuitionArt />
        </div>
        <figcaption className="format-scene-caption">
          <span className="format-scene-icon" aria-hidden="true">
            <Monitor className="ico" />
          </span>
          <span>
            <strong>Online tuition</strong>
            <small>One-to-one, live over video</small>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
