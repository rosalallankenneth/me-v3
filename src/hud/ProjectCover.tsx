/* Decorative cover art only. No project data or screenshots. */
function Network() {
  return (
    <>
      {[-1, 1].map((k) => (
        <g key={k} transform={"scale(" + k + " 1)"}>
          <path
            d="M37-15H82l19-19h112M51-4h58l18-18h99M50 12h67l22 22h75M49 24h46l26 26h94"
            opacity=".8"
          />
          {[82, 121, 156].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy={[-15, 50, -34][i]}
              r="3"
              fill="currentColor"
            />
          ))}
        </g>
      ))}
      {[2, 1, 0].map((i) => (
        <g key={i} transform={"translate(0 " + (i * 18 - 16) + ")"}>
          <path d="m0-32 65 31v6L0 36-65 5v-6Z" fill="#093343" />
          <path
            d="m-65-1 65 31 65-31L0-32Z"
            fill="currentColor"
            fillOpacity=".22"
            strokeWidth="1.6"
          />
          <path d="m-45-1 45 21 45-21-45-21Z" strokeDasharray="3 2" />
          <path d="M0-14 27-1 0 12-27-1Z" fill="currentColor" opacity=".88" />
        </g>
      ))}
    </>
  );
}
function Dental() {
  return (
    <>
      <circle r="64" strokeDasharray="1 4" strokeWidth="5" />
      <circle r="57" opacity=".6" />
      {[-1, 1].map((k) => (
        <g key={k} transform={"scale(" + k + " 1)"}>
          <path d="M62 0h22l14-14h28l10 14h80M61 9h141" opacity=".5" />
          <path d="M88-32h18m-9-9v18M122 27h12m-6-6v12" strokeWidth="3" />
          <path
            d="M0-36C-33-52-47-23-32 1C-26 9-27 42-17 42C-8 42-10 8 0 9"
            fill="currentColor"
            fillOpacity=".13"
            strokeWidth="2.4"
          />
          <path
            d="m0-36-18 14 18 31-32-8 14-23-18-3m18 3-7-18m8 82-4-36 3-28L0-12"
            opacity=".65"
          />
        </g>
      ))}
    </>
  );
}
function Reports() {
  return (
    <>
      <path
        d="M-200 9-123-9-79 10-26-18 5-6 71-44 126-19 200-37"
        strokeDasharray="3 3"
      />
      {[-10, 10, 30].map((y) => (
        <path key={y} d={"M-190 " + y + "h380"} opacity=".28" />
      ))}
      {[18, 38, 27, 52, 43, 70].map((h, i) => (
        <g key={i} transform={"translate(" + (i * 25 - 63) + " 39)"}>
          <path d={"M-9 0V-" + h + "l9-5 9 5V0L0 5Z"} fill="#242954" />
          <path
            d={"M0 5v-" + h + "l9-5v" + h + "Z"}
            fill="currentColor"
            opacity=".42"
          />
          <path d={"M-9 -" + h + "l9-5 9 5-9 5Z"} fill="currentColor" />
        </g>
      ))}
      <path d="m-94 10 36-29 26 9 25-26 26 9 47-30" strokeWidth="2.5" />
    </>
  );
}
function Training() {
  return (
    <g strokeWidth="2">
      <path d="M-245 0h106l11-12 11 28 12-53 9 45 10-8H-65M65 0h40l11-22 10 42 13-56 12 36h110" />
      <g transform="rotate(-18)">
        <path d="M-52-6H52V6H-52Z" fill="currentColor" fillOpacity=".3" />
        {[-1, 1].map((k) => (
          <g key={k} transform={"scale(" + k + " 1)"}>
            {[37, 56, 75].map((x, i) => (
              <g
                key={x}
                transform={
                  "translate(" + x + " 0) scale(1 " + (1 - i * 0.29) + ")"
                }
              >
                <path d="M0-33 5-40H14L18-33V33L14 40H5L0 33Z" fill="#182b19" />
                <path
                  d="M5-39V39H13V-39Z"
                  fill="currentColor"
                  fillOpacity=".45"
                  stroke="none"
                />
              </g>
            ))}
          </g>
        ))}
      </g>
    </g>
  );
}
function Tide() {
  return (
    <>
      <circle r="55" strokeDasharray="1 5" strokeWidth="3" opacity=".8" />
      <path
        d="M24-40A46 46 0 1 0 44 9A38 38 0 0 1 24-40Z"
        fill="currentColor"
        fillOpacity=".55"
        strokeWidth="2"
      />
      <path d="M16-27 19-17 29-14 19-11 16-1 13-11 3-14 13-17Z" fill="#fff" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={"translate(0 " + i * 3 + ")"}
          d={
            "M-290 13Q-211 -30 -139 5T5 15Q66 " + (i * 3 - 13) + " 140 7T290 0"
          }
          opacity={1 - i * 0.055}
        />
      ))}
    </>
  );
}
function DecisionTree() {
  return (
    <>
      <circle r="61" strokeDasharray="1 5" strokeWidth="3" opacity=".55" />
      <circle r="52" opacity=".26" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M0-40 35-9V5L57 27V38M35 5 14 26V38" strokeWidth="2.4" />
          <path d="M35-9h55l21-21h100M57 38h48l26-26h85" opacity=".45" />
          {[
            [35, -9],
            [14, 38],
            [57, 38],
            [90, -9],
            [105, 38],
          ].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle r={x > 60 ? 4 : 9} strokeWidth="2" fill="#102c42" />
              <circle r="3" fill="currentColor" />
            </g>
          ))}
        </g>
      ))}
      <path d="M0-56 16-40 0-24-16-40Z" strokeWidth="2" fill="#102c42" />
      <path d="M0-48 8-40 0-32-8-40Z" fill="currentColor" />
    </>
  );
}
const art: Record<string, () => React.ReactNode> = {
  "workforce-operations-platform": Network,
  "dental-benefits-intake": Dental,
  "reporting-interface": Reports,
  cadence: Training,
  "red-tide": Tide,
  metierpick: DecisionTree,
};
export function ProjectCover({ id }: { id: string }) {
  const Drawing = art[id] ?? Network;
  return (
    <div className="cover" aria-hidden="true">
      <svg
        viewBox="-82 -70 164 140"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
      >
        <g>
          <Drawing />
        </g>
      </svg>
    </div>
  );
}
