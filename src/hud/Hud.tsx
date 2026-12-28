"use client";

import { useLayoutEffect, useRef } from "react";
import { useMotion } from "./useMotion";
import { Navigation, Stepper, useSection, sections } from "./Navigation";
import { Glyph } from "./Glyph";
import { Profile } from "@/views/Profile";
import { Projects } from "@/views/Projects";
import { Experience, Education, Contact } from "@/views/Records";
import { Skills } from "@/views/Skills";
import { profile } from "@/content/profile";

const views = {
  profile: Profile,
  experience: Experience,
  education: Education,
  projects: Projects,
  skills: Skills,
  contact: Contact,
};

export function Hud({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const motion = useMotion(root);
  const { section, project } = useSection();
  const origin = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (section === "profile" && origin.current) {
      root.current
        ?.querySelector<HTMLAnchorElement>(
          '.credential[href="' + origin.current + '"]',
        )
        ?.focus({ preventScroll: true });
      origin.current = null;
    } else if (origin.current && origin.current !== "#" + section)
      origin.current = null;
  }, [section]);
  const View = views[section];
  return (
    <div
      ref={root}
      className="hud isolate"
      data-section={section}
      data-paused={motion.paused || motion.reduced || undefined}
    >
      {children}
      <Navigation section={section} motion={motion} />
      <main
        onClickCapture={(event) => {
          const link = (event.target as Element).closest<HTMLAnchorElement>(
            ".credential",
          );
          if (link) origin.current = link.hash;
        }}
      >
        <span className="sr-only" role="status">
          Current section, {section}
        </span>
        <section
          className={"projection " + section}
          key={section}
          aria-label={section}
        >
          <div className="scan" aria-hidden="true" />
          <View project={project} />
        </section>
      </main>
      <footer className="flex justify-between items-center">
        <div className="place flex items-center">
          <Glyph name="location" size={18} />
          {profile.location}
        </div>
        <div aria-hidden="true" className="index flex">
          {sections.map((item) => (
            <i key={item} className={section === item ? "lit" : ""} />
          ))}
        </div>
        <Stepper />
      </footer>
    </div>
  );
}
