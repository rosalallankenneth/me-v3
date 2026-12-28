import { useLayoutEffect, useRef } from "react";
import { projects, type Project } from "@/content/projects";
import { openProject } from "@/hud/Navigation";
import { Glyph } from "@/hud/Glyph";
import { ProjectDetail } from "./ProjectDetail";
import { ProjectCover } from "@/hud/ProjectCover";
import type { KeyboardEvent } from "react";

function browse(event: KeyboardEvent<HTMLDivElement>) {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const rows = Array.from(
    event.currentTarget.querySelectorAll(".posters"),
    (row) => Array.from(row.querySelectorAll("a")),
  );
  const target = event.target as HTMLAnchorElement;
  const r = rows.findIndex((row) => row.includes(target));
  if (r < 0) return;
  const col = rows[r].indexOf(target);
  let next: HTMLAnchorElement | undefined;
  switch (event.key) {
    case "ArrowLeft":
      next = rows[r].at(col - 1);
      break;
    case "ArrowRight":
      next = rows[r][(col + 1) % rows[r].length];
      break;
    case "ArrowDown":
    case "ArrowUp": {
      const row = rows[r + (event.key === "ArrowDown" ? 1 : -1)];
      if (row) next = row[Math.min(col, row.length - 1)];
      break;
    }
    default:
      return;
  }
  event.preventDefault();
  next?.focus({ preventScroll: true });
}

function Archive() {
  return (
    <div className="archive stage">
      <h1 className="sr-only">Project archive</h1>
      <div className="catalogue" onKeyDown={browse}>
        {(["Professional", "Personal"] as const).map((category) => {
          const group = projects.filter((item) => item.category === category);
          return (
            <section
              key={category}
              className="shelf"
              aria-labelledby={category}
            >
              <h2 id={category}>
                {category} projects <span>{group.length}</span>
                {category === "Professional" && (
                  <small>
                    <Glyph name="lock" size={13} />
                    Confidential
                  </small>
                )}
              </h2>
              <div className="posters">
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
                    <ProjectCover id={item.id} />
                    <span>{item.title}</span>
                    {item.status === "In progress" && (
                      <small>{item.status}</small>
                    )}
                    <Glyph name="next" size={17} />
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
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
