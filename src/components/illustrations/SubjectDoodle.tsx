type DoodleKind =
  | "math"
  | "science"
  | "atom"
  | "chemistry"
  | "biology"
  | "book"
  | "language"
  | "money"
  | "business"
  | "code"
  | "globe"
  | "landmark"
  | "people"
  | "nature"
  | "home"
  | "law";

const doodleByIcon: Record<string, DoodleKind> = {
  calculator: "math",
  flask: "science",
  atom: "atom",
  tubes: "chemistry",
  dna: "biology",
  book: "book",
  languages: "language",
  receipt: "money",
  trending: "money",
  briefcase: "business",
  cpu: "code",
  monitor: "code",
  globe: "globe",
  landmark: "landmark",
  users: "people",
  user: "people",
  blocks: "nature",
  home: "home",
  file: "law",
};

const sparkle = "M0 -7 2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z";

function Spark({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        className="subj-doodle-spark"
        d={sparkle}
        fill="currentColor"
        stroke="none"
      />
    </g>
  );
}

function renderDoodle(kind: DoodleKind) {
  switch (kind) {
    case "math":
      return (
        <>
          <path d="M24 16v20M14 26h20" />
          <path d="M50 68V40l32 28H50Z" />
          <path d="m69 21 14 14M83 21 69 35" />
          <path d="M16 58h20" />
          <circle cx="26" cy="51" r="2" fill="currentColor" stroke="none" />
          <circle cx="26" cy="65" r="2" fill="currentColor" stroke="none" />
          <Spark x={78} y={74} scale={0.7} />
        </>
      );
    case "science":
      return (
        <>
          <path d="M36 16h24M43 16v19L25 70c-3 6 1 11 8 11h30c7 0 11-5 8-11L53 35V16" />
          <path d="M33 63c7-5 12 4 19-1 5-4 9 2 13 0" />
          <circle cx="45" cy="49" r="3.4" />
          <circle cx="55" cy="42" r="2.2" />
          <circle cx="58" cy="54" r="1.7" />
          <circle cx="72" cy="24" r="3.2" />
          <Spark x={80} y={14} scale={0.65} />
        </>
      );
    case "atom":
      return (
        <>
          <ellipse cx="48" cy="48" rx="34" ry="13" />
          <ellipse cx="48" cy="48" rx="34" ry="13" transform="rotate(60 48 48)" />
          <ellipse cx="48" cy="48" rx="34" ry="13" transform="rotate(120 48 48)" />
          <circle cx="48" cy="48" r="5" fill="currentColor" stroke="none" />
          <circle cx="82" cy="48" r="3.2" fill="currentColor" stroke="none" />
          <circle cx="31" cy="19" r="3.2" fill="currentColor" stroke="none" />
          <circle cx="31" cy="77" r="3.2" fill="currentColor" stroke="none" />
          <Spark x={80} y={80} scale={0.65} />
        </>
      );
    case "chemistry":
      return (
        <>
          <path d="M44 30h16l16 18v18H28V48l16-18Z" />
          <path d="m44 30 8 9 8-9" />
          <circle cx="44" cy="30" r="3" fill="currentColor" stroke="none" />
          <circle cx="60" cy="48" r="3" fill="currentColor" stroke="none" />
          <path d="M28 56c5-3 8 2 12 0s7 2 12 0 8 3 12 0 6 2 12 0" />
          <circle cx="38" cy="66" r="2.2" />
          <circle cx="58" cy="66" r="2.2" />
          <circle cx="71" cy="30" r="3.4" />
          <circle cx="81" cy="19" r="2.2" />
          <Spark x={24} y={22} scale={0.65} />
        </>
      );
    case "biology":
      return (
        <>
          <path d="M48 14c16 3 16 14 0 17-16 3-16 14 0 17 16 3 16 14 0 17-16 3-16 14 0 17" />
          <path d="M48 14c-16 3-16 14 0 17 16 3 16 14 0 17-16 3-16 14 0 17 16 3 16 14 0 17" />
          <path d="M33 22h30M33 40h30M33 56h30M33 74h30" />
          <circle cx="33" cy="22" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="63" cy="40" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="33" cy="56" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="63" cy="74" r="2.2" fill="currentColor" stroke="none" />
          <Spark x={82} y={20} scale={0.65} />
        </>
      );
    case "book":
      return (
        <>
          <path d="M12 30c12-4 24-2 36 6 12-8 24-10 36-6v44c-12-4-24-2-36 6-12-8-24-10-36-6V30Z" />
          <path d="M48 36v44" />
          <path d="M21 42c6-1 11 1 17 4M21 54c6-1 11 1 17 4M58 46c6-3 11-5 17-4M58 58c6-3 11-5 17-4" />
          <Spark x={80} y={18} scale={0.7} />
        </>
      );
    case "language":
      return (
        <>
          <path d="M18 20h42c6 0 10 4 10 10v12c0 6-4 10-10 10H40L27 62V52h-9c-6 0-10-4-10-10V30c0-6 4-10 10-10Z" />
          <path d="M25 36h1M36 36h1M47 36h1" strokeWidth="4" />
          <path d="M44 56h28c6 0 10 4 10 10v4c0 6-4 10-10 10H66v8l-11-8H44c-6 0-10-4-10-10v-4c0-6 4-10 10-10Z" />
          <path d="M46 69h1M56 69h1M66 69h1" strokeWidth="4" />
          <Spark x={82} y={18} scale={0.65} />
        </>
      );
    case "money":
      return (
        <>
          <path d="M20 20h44v56l-8-6-8 6-8-6-8 6-8-6-4 4V20Z" />
          <path d="M30 34h24M30 46h24M30 58h14" />
          <circle cx="70" cy="58" r="15" fill="currentColor" fillOpacity="0.12" />
          <path d="M64 50h12M64 50c8 0 8 8 0 8h12M64 58l12 11" />
          <Spark x={28} y={12} scale={0.65} />
        </>
      );
    case "business":
      return (
        <>
          <rect x="14" y="34" width="66" height="42" rx="8" />
          <path d="M34 34v-8c0-4 3-8 8-8h10c5 0 8 4 8 8v8" />
          <path d="M14 52h66" />
          <rect x="43" y="47" width="9" height="10" rx="2" fill="currentColor" stroke="none" />
          <path d="m35 68 10-8 6 4 12-12M56 52h7v7" />
          <Spark x={82} y={20} scale={0.65} />
        </>
      );
    case "code":
      return (
        <>
          <rect x="16" y="34" width="34" height="34" rx="7" />
          <rect x="26" y="44" width="14" height="14" rx="3" />
          <path d="M26 34v-8M34 34v-8M42 34v-8M26 76v-8M34 76v-8M42 76v-8M16 42h-8M16 50h-8M16 58h-8M50 42h8M50 50h8M50 58h8" />
          <path d="m68 46-7 8 7 8M76 46l7 8-7 8" />
          <Spark x={26} y={18} scale={0.65} />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="44" cy="52" r="28" />
          <ellipse cx="44" cy="52" rx="12" ry="28" />
          <path d="M17 42c14-4 40-4 54 0M17 62c14 4 40 4 54 0" />
          <path d="M72 10c-8 0-12 7-12 12 0 7 12 17 12 17s12-10 12-17c0-5-4-12-12-12Z" fill="currentColor" fillOpacity="0.12" />
          <circle cx="72" cy="22" r="3.2" />
          <Spark x={22} y={80} scale={0.6} />
        </>
      );
    case "landmark":
      return (
        <>
          <path d="M16 36 48 16l32 20H16Z" />
          <path d="M12 36h72M26 42v24M40 42v24M56 42v24M70 42v24" />
          <path d="M18 70h60M13 79h70" />
          <circle cx="48" cy="28" r="3" fill="currentColor" stroke="none" />
          <Spark x={82} y={18} scale={0.65} />
        </>
      );
    case "people":
      return (
        <>
          <circle cx="48" cy="32" r="10" />
          <path d="M28 76c0-18 9-27 20-27s20 9 20 27" />
          <circle cx="23" cy="42" r="7" />
          <path d="M10 72c0-10 5-16 13-16" />
          <circle cx="73" cy="42" r="7" />
          <path d="M73 56c8 0 13 6 13 16" />
          <Spark x={80} y={18} scale={0.6} />
        </>
      );
    case "nature":
      return (
        <>
          <circle cx="23" cy="22" r="7" />
          <path d="M23 8V4M23 36v4M9 22H5M37 22h4M13 12l-3-3M33 32l3 3M33 12l3-3M13 32l-3 3" />
          <path d="M28 78c0-30 20-48 54-50-2 32-22 50-54 50Z" />
          <path d="M32 74c14-16 28-30 46-42" />
          <path d="M42 62c8 0 13-4 16-10M52 52c8 0 13-4 16-10" />
        </>
      );
    case "home":
      return (
        <>
          <path d="m18 46 30-26 30 26" />
          <path d="M26 42v34h44V42" />
          <path d="M42 76V58h12v18" />
          <path d="M48 52c0 0-7-4-7-9 0-3 3-5 7-1 4-4 7-2 7 1 0 5-7 9-7 9Z" fill="currentColor" fillOpacity="0.14" />
          <Spark x={82} y={20} scale={0.65} />
        </>
      );
    case "law":
      return (
        <>
          <path d="M48 22v54M38 78h20" />
          <circle cx="48" cy="16" r="3.2" />
          <path d="M24 30h48" />
          <path d="M24 30 12 44M24 30l12 14M12 44c4 10 16 10 24 0" />
          <path d="M72 30 60 44M72 30l12 14M60 44c4 10 16 10 24 0" />
          <path d="M48 22v8" />
          <Spark x={82} y={18} scale={0.6} />
        </>
      );
  }
}

export function SubjectDoodle({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const kind = doodleByIcon[icon] ?? "book";

  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {renderDoodle(kind)}
    </svg>
  );
}
