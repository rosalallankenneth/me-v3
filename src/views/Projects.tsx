import { useLayoutEffect, useRef } from "react";
import { projects, type Project } from "@/content/projects";
import { openProject } from "@/hud/Navigation";
import { Glyph } from "@/hud/Glyph";
import { ProjectDetail } from "./ProjectDetail";
import { Layers } from "@/hud/Optics";

function Archive() {
  return (
    <div className="archive stage">
      <h1>Project archive</h1>
      <div className="catalogue">
        {(["Professional", "Personal"] as const).map((category) => {
          const group = projects.filter((item) => item.category === category);
          return (
            <div key={category} className="shelf">
              <h2 className="annotation">
                {category} projects <span>{group.length}</span>
              </h2>
              {group.map((item) => (
                <a
                  key={item.id}
                  data-project={item.id}
                  href={"#projects/" + item.id}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.altKey ||
                      event.shiftKey
                    )
                      return;
                    event.preventDefault();
                    openProject(item.id);
                  }}
                >
                  <i className="pin" aria-hidden="true" />
                  <span>{item.title}</span>
                  {item.category === "Professional" ? (
                    <Glyph name="lock" size={15} />
                  ) : item.status === "In progress" ? (
                    <small>{item.status}</small>
                  ) : null}
                  <Glyph name="next" size={17} />
                </a>
              ))}
            </div>
          );
        })}
        <div className="hub" aria-hidden="true">
          <Layers />
        </div>
      </div>
      <p className="key">
        <Glyph name="lock" size={14} /> Professional projects are confidential
      </p>
    </div>
  );
}

export function Projects({ project }: { project?: Project }) {
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef<{ id: string; point: DOMRect } | null>(null);
  // Track marker positions on layout changes only. The shared diamond flies
  // between real endpoints for either history direction, including Back.
  useLayoutEffect(() => {
    const root = stage.current!;
    const last = previous.current;
    const links = Array.from(
      root.querySelectorAll<HTMLAnchorElement>("[data-project]"),
    );
    const link = links.find((a) => a.dataset.project === last?.id);
    const pin = (link ?? root).querySelector<HTMLElement>(".pin")!;
    const heading = root.querySelector<HTMLElement>("h1");
    if (project) heading?.focus({ preventScroll: true });
    else if (link) link.focus({ preventScroll: true });
    const target = pin.getBoundingClientRect();
    let animation: Animation | undefined;
    const hud = root.closest(".hud")!;
    if (
      last &&
      pin.animate &&
      !hud.hasAttribute("data-paused") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const dx = last.point.x - target.x,
        dy = last.point.y - target.y;
      animation = pin.animate(
        [
          { translate: dx + "px " + dy + "px", scale: "1" },
          { scale: "1.9", offset: 0.45 },
          { translate: "0px 0px", scale: "1" },
        ],
        { duration: 590, easing: "cubic-bezier(.24,.72,.26,1)" },
      );
    }
    function remember(event: Event) {
      const a = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        "[data-project]",
      );
      if (a)
        previous.current = {
          id: a.dataset.project!,
          point: a.querySelector(".pin")!.getBoundingClientRect(),
        };
    }
    if (project) previous.current = { id: project.id, point: target };
    // Recalculate the reverse flight after an orientation or viewport change.
    function resize() {
      if (project) {
        animation?.cancel();
        previous.current = {
          id: project.id,
          point: pin.getBoundingClientRect(),
        };
      }
    }
    window.addEventListener("resize", resize);
    root.addEventListener("click", remember, true);
    return () => {
      root.removeEventListener("click", remember, true);
      window.removeEventListener("resize", resize);
      animation?.cancel();
    };
  }, [project]);
  return (
    <div className="project-stage" ref={stage}>
      {project ? (
        <ProjectDetail key={project.id} project={project} />
      ) : (
        <Archive />
      )}
    </div>
  );
}
