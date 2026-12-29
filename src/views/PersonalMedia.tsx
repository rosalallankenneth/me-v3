import { useRef, useState } from "react";
import { projectAsset, type Personal } from "@/content/projects";
import { Glyph } from "@/hud/Glyph";
import { ProjectGallery } from "./ProjectGallery";

function Illustration() {
  return (
    <svg
      viewBox="0 0 460 265"
      role="img"
      aria-label="Illustrative cycle calendar"
    >
      <rect width="460" height="265" fill="#311d36" />
      <g fill="#f5f9ff" fontSize="20">
        <text x="28" y="42">
          Cycle calendar
        </text>
      </g>

      <g transform="translate(40 73)">
        {Array.from({ length: 28 }, (_, i) => (
          <g
            key={i}
            transform={
              "translate(" +
              ((i % 7) * 54 + 22) +
              " " +
              (Math.floor(i / 7) * 43 + 18) +
              ")"
            }
          >
            <circle r="17" fill={i >= 7 && i < 12 ? "#a13d64" : "#492c46"} />
            <text y="5" fontSize="15" fill="#fff" textAnchor="middle">
              {i + 1}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function PersonalMedia({ project }: { project: Personal }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const media = project.media;
  const sample =
    process.env.NODE_ENV === "development" &&
    !media &&
    project.id === "red-tide" &&
    project.draft;
  return (
    <div className="media-controls">
      {!!project.gallery?.length && (
        <ProjectGallery
          title={project.shortTitle ?? project.title}
          images={project.gallery}
        />
      )}
      {(sample || media) && (
        <button
          aria-haspopup="dialog"
          onClick={() => modal.current?.showModal()}
        >
          <Glyph name="expand" size={15} />
          {sample ? "Sample preview" : "View screenshot"}
        </button>
      )}
      {project.demo?.startsWith("https://") ? (
        <a target="_blank" rel="noopener noreferrer" href={project.demo}>
          {project.gallery ? "Open app" : "Launch demo"}
          <Glyph name="external" size={15} />
        </a>
      ) : (
        <span>Demo pending</span>
      )}
      {(media || sample) && (
        <dialog
          ref={modal}
          aria-labelledby="media-title"
          onClick={(e) => {
            if (e.target === modal.current) modal.current.close();
          }}
        >
          <article>
            <div className="flex justify-between items-center">
              <h2 id="media-title">{project.title}</h2>
              <button
                aria-label="Close preview"
                className="close grid place-items-center"
                onClick={() => modal.current?.close()}
              >
                <Glyph name="close" />
              </button>
            </div>
            {sample && (
              <>
                <div className="annotation">Sample content · Illustration</div>
                <Illustration />
              </>
            )}
            {media &&
              (failed ? (
                <p>Preview unavailable.</p>
              ) : (
                // The viewer accepts an approved local file at its native aspect ratio.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={projectAsset(media.src)}
                  alt={media.alt}
                  onError={() => setFailed(true)}
                />
              ))}
          </article>
        </dialog>
      )}
    </div>
  );
}
