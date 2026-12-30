import { useRef, useState } from "react";
import { career } from "@/content/career";
import { profile } from "@/content/profile";
import { resolveProject } from "@/content/projects";
import { AcademicArt, Signal } from "@/hud/Illustrations";
import { Glyph } from "@/hud/Glyph";
import { ProjectGallery } from "./ProjectGallery";

export function Experience() {
  const [index, setIndex] = useState(1);
  const [group, setGroup] = useState(0);
  const role = career[index];
  const entries = Object.entries(role.groups);
  return (
    <div className="career stage">
      <h1 className="annotation">Professional experience</h1>
      <div className="timeline" role="group" aria-label="Career timeline">
        <i aria-hidden="true" style={{ left: index ? "75%" : "25%" }} />
        {career.map((item, i) => (
          <button
            key={item.title}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              setGroup(0);
            }}
          >
            {item.dates}
          </button>
        ))}
      </div>
      <div className="post" key={index}>
        <h2>{role.title}</h2>
        <p>{role.employer}</p>
      </div>
      <div className="choices" role="group" aria-label="Responsibilities">
        {entries.map(([name], i) => (
          <button
            key={name}
            onClick={() => setGroup(i)}
            aria-pressed={i === group}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="account" aria-live="polite">
        <p className="readout" key={role.title + group}>
          {entries[group][1]}
        </p>
      </div>
    </div>
  );
}

const capstone = resolveProject("metierpick");

export function Education() {
  const [tree, setTree] = useState(false);
  return (
    <div className="degree stage" data-tree={tree}>
      <AcademicArt />
      <div className="academic-copy">
        <div aria-live="polite">
          <div className="readout" key={String(tree)}>
            <p className="annotation">
              {tree
                ? profile.capstoneCaption
                : `${profile.school} · ${profile.graduated}`}
            </p>
            <h1>{tree ? profile.capstoneName : profile.honor}</h1>
            <p>{tree ? profile.capstone : profile.degree}</p>
            <small>{tree ? profile.capstoneRole : profile.campus}</small>
          </div>
        </div>
        <div className="academic-actions">
          <button
            className={tree ? "degree-back" : "action"}
            title={tree ? "Back to degree" : undefined}
            onClick={() => setTree(!tree)}
          >
            {tree && <Glyph name="prev" size={17} />}
            {tree ? <span>Back to degree</span> : "Explore capstone"}
            {!tree && <Glyph name="branch" size={17} />}
          </button>
          {tree && !!capstone?.gallery?.length && (
            <ProjectGallery title={capstone.title} images={capstone.gallery} />
          )}
          {tree && (
            <a
              className="action"
              href={profile.capstoneUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open project
              <Glyph name="external" size={17} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function Contact() {
  const email = useRef<HTMLParagraphElement>(null);
  const [result, setResult] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setResult("Email copied");
    } catch {
      if (!email.current) return;
      const range = document.createRange();
      range.selectNodeContents(email.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setResult("Copy the selected address manually.");
    }
  }
  return (
    <div className="contact-view stage">
      <Signal />
      <h1>{profile.name}</h1>
      <p>{profile.role}</p>
      <p className="annotation">{profile.city}</p>
      <p ref={email} className="address">
        {profile.email}
      </p>
      <div className="direct">
        <a className="action" href={"mailto:" + profile.email}>
          <Glyph name="contact" size={18} />
          Email me
        </a>
        <button className="action" onClick={copy}>
          Copy email
        </button>
      </div>
      <p role="status">{result}</p>
    </div>
  );
}
