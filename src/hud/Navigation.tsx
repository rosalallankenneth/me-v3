import { useEffect, useState, useSyncExternalStore, useRef } from "react";
import { Glyph, Wordmark } from "./Glyph";

import { resolveProject } from "@/content/projects";
import { profile } from "@/content/profile";

export const sections = [
  "profile",
  "experience",
  "education",
  "projects",
  "skills",
  "contact",
] as const;
type Section = (typeof sections)[number];

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  window.addEventListener("projectchange", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
    window.removeEventListener("projectchange", notify);
  };
}
const snapshot = () => location.hash;
function parse(hash: string) {
  const [name, id] = hash.slice(1).split(/[/:]/);
  const section =
    name === "work"
      ? "projects"
      : (sections.find((item) => item === name) ?? "profile");
  const project = section === "projects" ? resolveProject(id) : undefined;
  return { section, project };
}
export function openProject(id: string) {
  if (parse(snapshot()).project) return;
  history.pushState({ fromArchive: true }, "", "#projects/" + id);
  window.dispatchEvent(new Event("projectchange"));
}
export function returnToArchive() {
  if (!parse(snapshot()).project) return;
  if (history.state?.fromArchive) history.back();
  else {
    history.replaceState(null, "", "#projects");
    window.dispatchEvent(new Event("projectchange"));
  }
}
function step(direction: number) {
  const position = sections.indexOf(parse(snapshot()).section);
  location.hash =
    sections[(position + direction + sections.length) % sections.length];
}

export function useSection() {
  const hash = useSyncExternalStore(subscribe, snapshot, () => "");
  const current = parse(hash);
  useEffect(() => {
    document.title =
      (current.project?.title ??
        current.section[0].toUpperCase() + current.section.slice(1)) +
      " | " +
      profile.name;
  }, [current.project, current.section]);
  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        document.querySelector("dialog[open]")
      )
        return;
      if (event.key === "Escape" && !event.repeat) returnToArchive();
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
        document
          .querySelector<HTMLButtonElement>(".menu-trigger")
          ?.focus({ preventScroll: true });
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  return current;
}

function Fullscreen() {
  const [mode, setMode] = useState<"enter" | "exit" | null>(null);
  useEffect(() => {
    function update() {
      setMode(
        !document.fullscreenEnabled
          ? null
          : document.fullscreenElement
            ? "exit"
            : "enter",
      );
    }
    update();
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  if (!mode) return null;
  const label = mode === "enter" ? "Enter fullscreen" : "Exit fullscreen";
  function toggle() {
    const change = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    change.catch(() => setMode(null));
  }
  return (
    <button
      className="screen grid place-items-center"
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <Glyph name={mode === "enter" ? "expand" : "shrink"} />
    </button>
  );
}

type Props = {
  section: Section;
  motion: { paused: boolean; reduced: boolean; toggle: () => void };
};
export function Navigation({ section, motion }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const close = () => dialog.current?.close();
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);
  const label = motion.paused ? "Resume motion" : "Pause motion";
  return (
    <header className="flex justify-between items-center">
      <div className="brand flex items-center">
        <Wordmark />
        <span>Portfolio</span>
      </div>
      <div className="dock">
        <button
          className="flank"
          aria-label="Previous section"
          onClick={() => step(-1)}
        >
          <Glyph name="prev" size={17} />
        </button>
        <button
          className="menu-trigger"
          aria-label={"Open menu, current section " + section}
          aria-haspopup="dialog"
          aria-expanded={expanded}
          aria-controls="destinations"
          onClick={() => {
            dialog.current?.showModal();
            setExpanded(true);
            dialog.current
              ?.querySelector<HTMLElement>("[aria-current]")
              ?.focus();
          }}
        >
          <span key={section}>
            <Glyph name={section} />
            {section}
          </span>
          <span>
            <Glyph name="menu" size={16} />
            Menu
          </span>
          <i className="locator" aria-hidden="true" />
        </button>
        <button
          className="flank"
          aria-label="Next section"
          onClick={() => step(1)}
        >
          <Glyph name="next" size={17} />
        </button>
      </div>
      <dialog
        id="destinations"
        ref={dialog}
        aria-label="Portfolio sections"
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <div className="flex justify-between items-center">
            <span className="annotation">Portfolio menu</span>
            <button
              className="close grid place-items-center"
              aria-label="Close menu"
              onClick={() => dialog.current?.close()}
            >
              <Glyph name="close" />
            </button>
          </div>
          <nav
            aria-label="Portfolio"
            onKeyDown={(event) => {
              const delta = (
                {
                  ArrowLeft: -1,
                  ArrowRight: 1,
                  ArrowUp: -2,
                  ArrowDown: 2,
                } as Record<string, number>
              )[event.key];
              if (!delta) return;
              event.preventDefault();
              const links = Array.from(
                event.currentTarget.querySelectorAll("a"),
              );
              links[
                (links.indexOf(event.target as HTMLAnchorElement) +
                  delta +
                  links.length) %
                  links.length
              ]?.focus();
            }}
          >
            {sections.map((name) => (
              <a
                key={name}
                href={"#" + name}
                onClick={(event) => {
                  dialog.current?.close();
                  if (
                    section === "projects" &&
                    name === section &&
                    parse(snapshot()).project &&
                    !event.ctrlKey &&
                    !event.metaKey
                  ) {
                    event.preventDefault();
                    returnToArchive();
                  }
                }}
                aria-current={section === name ? "page" : undefined}
              >
                <Glyph name={name} />
                {name}
              </a>
            ))}
          </nav>
        </article>
      </dialog>
      <div className="settings flex items-center">
        {!motion.reduced && (
          <button
            className="motion flex items-center"
            aria-label={label}
            title={label}
            onClick={motion.toggle}
          >
            <span className="wave flex items-center" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>
              Motion <b>{motion.paused ? "Off" : "On"}</b>
            </span>
          </button>
        )}
        <Fullscreen />
      </div>
    </header>
  );
}

export function Stepper() {
  return (
    <div className="stepper flex items-center">
      <button
        aria-label="Previous section"
        aria-keyshortcuts="ArrowLeft"
        onClick={() => step(-1)}
      >
        <Glyph name="prev" size={17} />
      </button>
      <button
        aria-label="Next section"
        aria-keyshortcuts="ArrowRight"
        onClick={() => step(1)}
      >
        <Glyph name="next" size={17} />
      </button>
      <span>Navigate</span>
    </div>
  );
}
