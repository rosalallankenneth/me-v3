import { useRef, useState } from "react";
import { profile } from "@/content/profile";
import { Glyph } from "@/hud/Glyph";
import { Optics } from "@/hud/Optics";

function ProfileDetails() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(0);
  const topics = ["Experience", "Leadership", "Education"];
  return (
    <>
      <button
        className="action ts-button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Profile details <Glyph name="plus" size={18} />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="topic"
        onClose={() => setPage(0)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <div className="flex justify-between items-center">
            <span className="annotation">{profile.name}</span>
            <button
              className="close grid place-items-center"
              aria-label="Close profile details"
              onClick={() => dialog.current?.close()}
            >
              <Glyph name="close" />
            </button>
          </div>
          <div aria-live="polite">
            <div key={page} className="readout">
              <h2 id="topic">{topics[page]}</h2>
              {page === 2 ? (
                <p>
                  {profile.degree}
                  <br />
                  {profile.school} · {profile.graduated}
                  <br />
                  <strong>{profile.honor}</strong>
                </p>
              ) : (
                <p>{page === 0 ? profile.summary : profile.leadership}</p>
              )}
            </div>
          </div>
          <div className="pager flex justify-between items-center">
            <button
              aria-label="Previous profile topic"
              onClick={() => setPage((page + 2) % 3)}
            >
              <Glyph name="prev" />
            </button>
            <span>
              {page + 1} / {topics.length}
            </span>
            <button
              aria-label="Next profile topic"
              onClick={() => setPage((page + 1) % 3)}
            >
              <Glyph name="next" />
            </button>
          </div>
        </article>
      </dialog>
    </>
  );
}

export function Profile() {
  return (
    <>
      <div className="seal">
        <Optics />
      </div>
      <div className="identity">
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
      </div>
      <div className="credentials">
        <a className="credential" href="#experience">
          <Glyph name="experience" size={30} />
          <strong>{profile.experience}</strong>
          <span>Experience</span>
          <em>Trace my career</em>
        </a>
        <a className="credential" href="#education">
          <Glyph name="award" size={30} />
          <strong>{profile.honor}</strong>
          <span>Academic honor</span>
          <em>Explore my academic record</em>
        </a>
      </div>
      <ProfileDetails />
    </>
  );
}
