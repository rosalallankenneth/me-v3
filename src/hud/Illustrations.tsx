export function AcademicArt() {
  return (
    <svg
      aria-hidden="true"
      className="academic-art"
      viewBox="-160 -150 320 300"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <radialGradient id="medallion">
          <stop stopColor="#004667" />
          <stop offset="1" stopColor="#0f98ad" stopOpacity=".15" />
        </radialGradient>
      </defs>
      <g className="seal-rim">
        <circle
          r="135"
          strokeDasharray="1 6"
          strokeWidth="6"
          className="spin"
        />
        <circle
          r="126"
          strokeDasharray="34 6 2 6 2 16"
          className="counter"
          strokeWidth="2"
        />
        <circle r="112" fill="url(#medallion)" />
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + i * 15 + ")"}
            d="M0-122 42-96 0-87-42-96Z"
            opacity=".6"
          />
        ))}
      </g>
      <g className="insignia" strokeWidth="2">
        <path d="M-79-22 0-59 79-22 0 13Z" fill="#0e707d" />
        <path
          d="M-49-7V22Q0 58 49 22V-7M0-23 67-2V27M62 38l5-11 5 11Z"
          strokeWidth="3"
        />
        <circle cy="-23" r="5" fill="currentColor" />
        {[-1, 1].map((side) => (
          <g key={side} transform={"scale(" + side + " 1)"} className="laurel">
            <path d="M-10 90Q91 72 91-6" />
            {Array.from({ length: 7 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + -i * 12 + ")"}
                d="M8 87Q18 82 16 69Q5 75 8 87ZM8 90Q17 99 24 95Q18 87 8 90Z"
                strokeWidth=".8"
                fill="currentColor"
              />
            ))}
          </g>
        ))}
        <path
          d="m0-92 4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1Z"
          className="laurel"
          fill="currentColor"
        />
      </g>
      <g className="tree">
        <path
          pathLength="1"
          d="M0-106V-72L-72-30V12L-118 56V96M-72 12l40 44v40M0-72 72-30V12L32 56V96M72 12l46 44v40"
          strokeWidth="2.5"
        />
        {[
          [0, -106],
          [-72, -30],
          [72, -30],
          [-118, 96],
          [-32, 96],
          [32, 96],
          [118, 96],
        ].map(([x, y], i) => (
          <g key={i} transform={"translate(" + x + " " + y + ")"}>
            <circle r="24" strokeDasharray="2 6" className="spin" />
            <path
              d="M0-18 16-9V9L0 18-16 9V-9Z"
              fill="#064858"
              strokeWidth="2"
            />
            <path d="M0-7 7 0 0 7-7 0Z" fill={i < 3 ? "#e9ffff" : "#ffd796"} />
          </g>
        ))}
      </g>
    </svg>
  );
}
export function Signal() {
  return (
    <svg
      className="signal"
      viewBox="-300 -80 600 160"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {[-1, 1].map((i) => (
        <g transform={"scale(" + i + " 1)"} key={i}>
          <path d="M305 0H184L164-20H91M263 15H170L150 35H104" opacity=".55" />
          <path className="pulse" d="M305 0H184L164-20H91" strokeWidth="3" />
          <path
            d="M76-54Q108 0 76 54M92-64Q130 0 92 64"
            strokeDasharray="3 5"
          />
        </g>
      ))}
      <g className="letter" strokeWidth="2">
        <path d="M-64-40H64V40H-64Z" fill="#093753" />
        <path d="M-64-40 0 9 64-40M-64 40-13 0M64 40 13 0" strokeWidth="3" />
        <path d="M-64-30 0 19 64-30" opacity=".5" />
      </g>
    </svg>
  );
}
