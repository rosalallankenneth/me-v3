import { useState } from "react";
import { disciplines } from "@/content/skills";
import { Glyph } from "@/hud/Glyph";
import { Optics } from "@/hud/Optics";

export function Skills() {
  const [selected, setSelected] = useState(1);
  const current = disciplines[selected];
  return (
    <div className="map">
      <div className="disciplines">
        <h1>Technical skills</h1>
        <div role="group" aria-label="Disciplines">
          {disciplines.map(({ icon, name }, index) => (
            <button
              key={name}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              <Glyph name={icon} size={18} />
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="junction" key={current.icon}>
        <svg
          className="linkage"
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            pathLength="1"
            d={"M0 " + (50 + ((selected - 3) * 100) / 7) + " H18 L80 50 H100"}
          />
        </svg>
        <Optics icon={current.icon} />
      </div>
      <div className="tools" aria-live="polite">
        <div className="readout" key={current.name}>
          <h2>
            {current.name === "Learning"
              ? "Currently learning"
              : current.name === "Collaboration"
                ? "Development & collaboration"
                : current.name}
          </h2>
          <ul>
            {current.tools.map((name, i) => (
              <li key={name} style={{ animationDelay: i * 45 + "ms" }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
