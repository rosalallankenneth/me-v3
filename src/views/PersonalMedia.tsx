import { useRef, useState } from "react";
import { projectAsset, type Personal } from "@/content/projects";
import { Glyph } from "@/hud/Glyph";
import { ProjectGallery } from "./ProjectGallery";

export function PersonalMedia({ project }: { project: Personal }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const media = project.media;
  return (
    <div className="media-controls">
      {!!project.gallery?.length && (
        <ProjectGallery
          title={project.shortTitle ?? project.title}
          images={project.gallery}
        />
      )}
      {media && (
        <button
          aria-haspopup="dialog"
          onClick={() => modal.current?.showModal()}
        >
          <Glyph name="expand" size={15} />
          View screenshot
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
      {media && (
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
            {failed ? (
              <p>Preview unavailable.</p>
            ) : (
              // The viewer accepts an approved local file at its native aspect ratio.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={projectAsset(media.src)}
                alt={media.alt}
                onError={() => setFailed(true)}
              />
            )}
          </article>
        </dialog>
      )}
    </div>
  );
}
