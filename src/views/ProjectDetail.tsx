import { useState } from "react";
import { type Project, type Topic, topics } from "@/content/projects";
import { returnToArchive } from "@/hud/Navigation";
import { PersonalMedia } from "./PersonalMedia";
import { Glyph } from "@/hud/Glyph";
import { Layers, Optics } from "@/hud/Optics";

export function ProjectDetail({ project }: { project: Project }) {
  const [topic, setTopic] = useState<Topic>("Overview");
  const content = project.details[topic];
  const sample =
    process.env.NODE_ENV === "development" && project.draft
      ? project.samples?.[topic]
      : undefined;
  const icon =
    project.id === "dental-eligibility-forms"
      ? "form"
      : project.id === "reports-dashboard"
        ? "report"
        : project.id === "red-tide"
          ? "cycle"
          : "training";
  return (
    <div className="case" data-kind={project.category}>
      <button className="back" onClick={returnToArchive}>
        <Glyph name="prev" size={17} />
        Back to archive
      </button>
      <div className="case-heading flex items-center">
        {project.id === "workforce-operations-platform" ? (
          <Layers />
        ) : (
          <Optics icon={icon} />
        )}
        <div>
          <div className="annotation flex items-center">
            <i className="pin" aria-hidden="true" />
            {project.category} project
            {project.status !== "Unconfirmed" && (
              <span className="flex items-center">
                {project.category === "Professional" && (
                  <Glyph name="lock" size={14} />
                )}
                {project.status}
              </span>
            )}
          </div>
          <h1 tabIndex={-1}>{project.title}</h1>
          {project.category === "Personal" && (
            <PersonalMedia project={project} />
          )}
        </div>
      </div>
      <div className="choices" role="group" aria-label="Project details">
        {topics.map((name) => (
          <button
            key={name}
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="details" aria-live="polite">
        <div key={topic} className="readout">
          {!content ? null : typeof content === "string" ? (
            <p>{content}</p>
          ) : (
            <ul
              className={
                topic === "Engineering" ? "engineering" : "technologies"
              }
              aria-label={"Project " + topic}
            >
              {content.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {sample && (
            <div className="sample">
              <small>Sample content</small>
              <p>{typeof sample === "string" ? sample : sample.join(" · ")}</p>
            </div>
          )}
          {!content && !sample && <p>Details pending review.</p>}
        </div>
      </div>
    </div>
  );
}
