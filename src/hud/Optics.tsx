import { Glyph } from "./Glyph";

export function Optics({
  icon = "code",
}: {
  icon?: React.ComponentProps<typeof Glyph>["name"];
}) {
  return (
    <div className="optics" aria-hidden="true">
      <svg viewBox="-110 -110 220 220" fill="none" stroke="currentColor">
        <defs>
          <linearGradient id="glass" x2="0" y2="1">
            <stop stopColor="#14eaff" stopOpacity=".38" />
            <stop offset=".55" stopColor="#079ccb" stopOpacity=".07" />
            <stop offset="1" stopColor="#31fbff" stopOpacity=".42" />
          </linearGradient>
          <pattern
            id="lines"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 1h4" strokeOpacity=".18" />
          </pattern>
        </defs>
        <circle r="102" strokeDasharray="1 5" strokeOpacity=".6" />
        <g className="spin">
          <circle
            r="96"
            strokeDasharray="32 8 3 6 108 12 4 28"
            strokeOpacity=".66"
          />
          <circle r="89" strokeDasharray="1 5.21" strokeWidth="6" />
          <circle
            r="89"
            strokeDasharray="55 224.6"
            strokeWidth="5"
            stroke="#abffff"
          />
        </g>
        <g className="counter">
          <circle r="79" strokeWidth="2" strokeDasharray="42 6 60 140" />
          <circle r="75" strokeDasharray="14 8 5 8 2 90" strokeWidth="3" />
        </g>
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            transform={"rotate(" + angle + ")"}
            fill="currentColor"
            d="M-4-107h8l-4 7Z"
          />
        ))}
        <path
          d="M0-71 62-35V35L0 71-62 35V-35Z"
          fill="url(#glass)"
          strokeWidth="1.5"
        />
        <path
          d="M0-64 56-32V32L0 64-56 32V-32Z"
          fill="url(#lines)"
          strokeOpacity=".65"
        />
        <path
          d="m-18-61 18-10 18 10M62-20v-15L48-43M62 20v15L48 43M-18 61 0 71 18 61M-62-20v-15l14-8M-62 20v15l14 8"
          stroke="#b1ffff"
          strokeWidth="3"
        />
      </svg>
      <Glyph name={icon} size={60} />
    </div>
  );
}

export function Layers() {
  return (
    <svg
      className="layers"
      aria-hidden="true"
      viewBox="0 0 300 220"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <linearGradient id="plate" x2=".5" y2="1">
          <stop stopColor="#0c455d" stopOpacity=".25" />
          <stop offset="1" stopColor="#05cdeb" stopOpacity=".45" />
        </linearGradient>
        <pattern
          id="lattice"
          patternUnits="userSpaceOnUse"
          width="20"
          height="10"
        >
          <path d="M0 5 10 0l10 5-10 5Z" opacity=".32" />
        </pattern>
      </defs>
      <ellipse
        cx="150"
        cy="154"
        rx="146"
        ry="57"
        strokeDasharray="2 6"
        opacity=".6"
      />
      <path d="M20 65v90m260-90v90M150 5v210" strokeDasharray="2 5" />
      {[2, 1, 0].map((i) => (
        <g transform={"translate(0 " + i * 40 + ")"} key={i}>
          <g className="sheet" style={{ animationDelay: -i * 0.65 + "s" }}>
            <path
              d="M20 65 138 6h24l118 59v8l-118 59h-24L20 73Z"
              fill="url(#plate)"
              strokeWidth="1.4"
            />
            <path
              d="m20 65 118 59h24l118-59M138 124v8m24-8v8"
              strokeWidth="2"
            />
            <path d="M36 65 150 8l114 57-114 56Z" fill="url(#lattice)" />
            <path
              d="m44 77 24 12m188-12-24 12"
              stroke="white"
              strokeWidth="3"
            />
            <path
              d="m77 64 73-36 73 36-73 36Z"
              fill="#06283d"
              strokeWidth="1.6"
            />
            <path
              d="m108 65 42-21 42 21-42 21Z"
              fill="var(--aqua)"
              opacity=".68"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
