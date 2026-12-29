import { useState } from "react";
import { type Project, type Topic, topics } from "@/content/projects";
import { returnToArchive } from "@/hud/Navigation";
import { PersonalMedia } from "./PersonalMedia";
import { Glyph } from "@/hud/Glyph";
import { Optics } from "@/hud/Optics";

const shortLabels: Partial<Record<Topic, string>> = {
  Responsibilities: "My role",
  Technologies: "Stack",
};

const icons: Record<string, React.ComponentProps<typeof Optics>["icon"]> = {
  "workforce-operations-platform": "workforce",
  "dental-benefits-intake": "form",
  "reporting-interface": "report",
  "red-tide": "cycle",
  cadence: "training",
  metierpick: "branch",
};

export function ProjectDetail({ project }: { project: Project }) {
  const [topic, setTopic] = useState<Topic>("Overview");
  const content = project.details[topic];
  const availableTopics = topics.filter(
    (name) => project.draft || project.details[name] !== undefined,
  );
  const extended = Object.values(project.details).some(
    (value) => typeof value === "object" && "sections" in value,
  );
  const sample =
    process.env.NODE_ENV === "development" && project.draft
      ? project.samples?.[topic]
      : undefined;
  return (
    <div
      className="case"
      data-kind={project.category}
      data-extended={extended || undefined}
    >
      <button className="back" onClick={returnToArchive}>
        <Glyph name="prev" size={17} />
        Back to archive
      </button>
      <div className="case-heading flex items-center">
        <Optics icon={icons[project.id]} />
        <div>
          <div className="annotation flex items-center">
            <i className="pin" aria-hidden="true" />
            {project.category}
            {project.status !== "Unconfirmed" && (
              <span className="flex items-center">
                {project.category === "Professional" && (
                  <Glyph name="lock" size={14} />
                )}
                {project.status}
              </span>
            )}
            <span>{project.caption}</span>
          </div>
          <h1 tabIndex={-1}>{project.title}</h1>
          {project.category === "Personal" && (
            <PersonalMedia project={project} />
          )}
        </div>
      </div>
      <div className="choices" role="group" aria-label="Project details">
        {availableTopics.map((name) => (
          <button
            key={name}
            value={name}
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
          >
            {shortLabels[name] ? (
              <>
                <span className="topic-full">{name}</span>
                <span className="topic-short">{shortLabels[name]}</span>
              </>
            ) : (
              name
            )}
          </button>
        ))}
      </div>
      <div className="details" aria-live="polite">
        <div
          key={topic}
          className="readout"
          role={extended ? "region" : undefined}
          aria-label={extended ? topic : undefined}
          tabIndex={extended ? 0 : undefined}
        >
          {!content ? null : typeof content === "string" ? (
            <p>{content}</p>
          ) : !Array.isArray(content) ? (
            <div
              className={
                topic === "Technologies"
                  ? "project-copy stack-groups"
                  : "project-copy"
              }
            >
              {content.sections.map(({ title, text }) => (
                <div key={title ?? text}>
                  {title && <h2>{title}</h2>}
                  <p>{text}</p>
                </div>
              ))}
            </div>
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
