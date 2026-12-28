function Wing() {
  return (
    <svg
      className="wing"
      viewBox="0 0 400 700"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
    >
      <path
        opacity=".24"
        d="M390 8C186 52 101 216 101 350s85 298 289 342M354 24C183 78 112 224 112 350s71 272 242 326"
      />
      <path
        strokeDasharray="1 6"
        opacity=".45"
        strokeWidth="5"
        d="M368 22C195 74 119 218 119 350s76 276 249 328"
      />
      <path
        strokeWidth="3"
        opacity=".6"
        d="M217 104q-31 29-56 70M217 596q-31-29-56-70"
      />
      <path
        d="M126 178Q47 350 126 522"
        strokeDasharray="1 9"
        opacity=".65"
        strokeWidth="8"
      />
      <path
        d="M147 197Q84 350 147 503"
        strokeDasharray="34 7 3 8 6 33 48 40"
        strokeWidth="2"
        opacity=".65"
      />
      <path
        className="trace"
        d="M390 8C186 52 101 216 101 350s85 298 289 342"
      />
      <path
        opacity=".5"
        d="M0 133h48l33-32h139l46-46h66M0 567h48l33 32h139l46 46h66"
      />
      <path
        opacity=".35"
        strokeDasharray="3 6"
        d="M60 123h67l32-32h236M60 577h67l32 32h236"
      />
      <path d="M76 106l6-6h51m-57 494 6 6h51" strokeWidth="2" />
      <path
        fill="currentColor"
        d="M216 98h6v6h-6zm0 498h6v6h-6zM170 142l15-5-5 11zm0 416 15 5-5-11z"
      />
      <path
        strokeDasharray="2 7"
        opacity=".5"
        d="M15 220v260"
        strokeWidth="6"
      />
      <path d="M13 320v60m4-52v44M4 350h28" />
      <path d="M55 330v40m-5-30v20m-6-15v10" opacity=".8" />
    </svg>
  );
}

function Emitter() {
  return (
    <div className="emitter">
      <div className="shaft" />
      <div className="rays">
        {Array.from({ length: 37 }, (_, i) => (
          <i
            key={i}
            style={{
              left: i * 2.71 + 1 + "%",
              height: 15 + ((i * 73) % 84) + "%",
              animationDelay: "-" + (i % 11) + "s",
              animationDuration: 3 + (i % 5) + "s",
            }}
          />
        ))}
      </div>
      <svg
        className="plinth"
        viewBox="-500 -105 1000 210"
        fill="none"
        stroke="currentColor"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="metal">
            <stop stopColor="#0e739e" />
            <stop offset=".18" stopColor="#55eaff" />
            <stop offset=".5" stopColor="#0e829f" />
            <stop offset=".8" stopColor="#68f9ff" />
            <stop offset="1" stopColor="#086091" />
          </linearGradient>
          <radialGradient id="pool">
            <stop stopColor="#dcffff" />
            <stop offset=".11" stopColor="#52faff" />
            <stop offset=".52" stopColor="#00d7ff" stopOpacity=".42" />
            <stop offset="1" stopColor="#008fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse rx="500" ry="99" opacity=".28" />
        <ellipse rx="483" ry="92" strokeDasharray="2 7" opacity=".48" />
        <ellipse
          rx="427"
          ry="81"
          strokeWidth="2"
          strokeDasharray="2 4 60 9 35 8 115 50"
          opacity=".65"
        />
        <ellipse rx="404" ry="76" opacity=".38" />
        <ellipse
          cy="5"
          rx="345"
          ry="61"
          stroke="url(#metal)"
          strokeWidth="6"
          strokeDasharray="124 10 25 8 44 7 208 10"
          opacity=".46"
        />
        <ellipse rx="348" ry="61" stroke="url(#metal)" strokeWidth="1.8" />
        <ellipse
          rx="324"
          ry="54"
          strokeWidth="3"
          opacity=".75"
          strokeDasharray="75 5 9 6 10 10 194 17"
        />
        <ellipse rx="309" ry="50" strokeDasharray="1 4" strokeWidth="3" />
        <ellipse rx="280" ry="46" strokeWidth="1.5" />
        <ellipse rx="266" ry="41" opacity=".62" />
        <ellipse
          rx="247"
          ry="39"
          strokeWidth="4"
          strokeDasharray="4 9 1 5"
          opacity=".52"
        />
        <ellipse
          rx="216"
          ry="35"
          stroke="url(#metal)"
          strokeWidth="3"
          strokeDasharray="143 27 4 10 26 6"
        />
        <ellipse cy="-6" rx="171" ry="25" strokeWidth="1.6" />
        <ellipse
          cy="-7"
          rx="153"
          ry="21"
          strokeWidth="4"
          strokeDasharray="1 3"
          opacity=".57"
        />
        <ellipse cy="-8" rx="130" ry="18" stroke="#c2ffff" strokeWidth="2" />
        <ellipse cy="-9" rx="295" ry="52" stroke="none" fill="url(#pool)" />
        <ellipse cy="-9" rx="90" ry="7" strokeWidth="2" stroke="#dcffff" />
        <g className="hover-ring">
          <ellipse
            cy="-37"
            rx="148"
            ry="22"
            strokeDasharray="55 9 14 6 2 7"
            opacity=".63"
          />
          <ellipse
            cy="-41"
            rx="156"
            ry="24"
            strokeDasharray="1 6"
            opacity=".52"
          />
          <ellipse
            cy="-48"
            rx="120"
            ry="17"
            strokeWidth="1.4"
            strokeDasharray="5 23 77 9 12 9"
            opacity=".45"
          />
        </g>
        <path d="M-128-7v-94H128V-7" stroke="none" fill="url(#column)" />
        <defs>
          <linearGradient id="column" x2="0" y2="1">
            <stop stopColor="#42fbff" stopOpacity="0" />
            <stop offset="1" stopColor="#52ffff" stopOpacity=".22" />
          </linearGradient>
        </defs>
        <g transform="scale(1 .19)">
          <g className="spin">
            <circle
              r="461"
              strokeWidth="10"
              strokeDasharray="138 130 8 10 8 10 8 560"
            />
            <circle
              r="388"
              strokeWidth="27"
              strokeDasharray="2 13"
              opacity=".58"
            />
            <circle
              r="366"
              strokeWidth="10"
              strokeDasharray="53 180 124 42 14 480"
              stroke="#86faff"
            />
          </g>
        </g>
        <g transform="scale(1 .15)">
          <g className="counter">
            <circle r="236" strokeWidth="11" strokeDasharray="46 220 112 9" />
            <circle
              r="197"
              strokeWidth="19"
              strokeDasharray="4 15 12 8 2 8"
              opacity=".65"
            />
          </g>
        </g>
      </svg>
      <div className="spark" />
    </div>
  );
}

export function Environment() {
  return (
    <div
      aria-hidden="true"
      className="space absolute inset-0 pointer-events-none overflow-hidden"
    >
      <div className="depth absolute inset-0">
        <div className="fog absolute inset-0" />
        <div className="mesh absolute inset-0" />
        <div className="floor">
          <div />
        </div>
        <div className="horizon" />
        <div className="wings">
          <Wing />
          <Wing />
        </div>
        <Emitter />
      </div>
      <div className="texture absolute inset-0" />
      <div className="perimeter">
        <i />
        <i />
        <i />
        <i />
        <span className="rim" />
        <span className="rim bottom" />
      </div>
    </div>
  );
}
