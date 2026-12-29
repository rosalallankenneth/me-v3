import { useRef, useState } from "react";
import { projectAsset, type ScreenshotPair } from "@/content/projects";
import { Glyph } from "@/hud/Glyph";

type Device = "desktop" | "mobile";

export function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: ScreenshotPair[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const [device, setDevice] = useState<Device>("desktop");
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const view = images[index];
  const src = projectAsset(view[device]);

  function step(offset: number) {
    setIndex((current) => (current + offset + images.length) % images.length);
  }

  function show() {
    setDevice(
      matchMedia("(orientation: portrait)").matches ? "mobile" : "desktop",
    );
    setIndex(0);
    setOpen(true);
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLButtonElement>(".close")?.focus();
  }

  return (
    <>
      <button aria-haspopup="dialog" onClick={show}>
        <Glyph name="expand" size={15} />
        Screenshots
      </button>
      <dialog
        ref={dialog}
        className="project-gallery"
        aria-label={title + " screenshots"}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
            return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <article>
          <div className="gallery-bar">
            <h2>{title}</h2>
            <div role="group" aria-label="Screenshot layout">
              {(["desktop", "mobile"] as const).map((mode) => (
                <button
                  key={mode}
                  aria-pressed={device === mode}
                  onClick={() => setDevice(mode)}
                >
                  {mode === "desktop" ? "Desktop" : "Mobile"}
                </button>
              ))}
            </div>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open full-size screenshot in a new tab"
              title="Open full size"
            >
              <Glyph name="external" size={18} />
            </a>
            <button
              className="close"
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <Glyph name="close" />
            </button>
          </div>
          <div
            className="gallery-frame"
            onTouchStart={(e) => {
              touch.current =
                e.touches.length === 1 ? e.touches[0].clientX : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const distance = touch.current - e.changedTouches[0].clientX;
              touch.current = null;
              if (Math.abs(distance) > 45) step(distance > 0 ? 1 : -1);
            }}
          >
            {open && (
              // Preserve the original screenshot at its native aspect ratio.
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={view.alt} draggable={false} />
            )}
          </div>
          <div className="gallery-navigation">
            <button aria-label="Previous screenshot" onClick={() => step(-1)}>
              <Glyph name="prev" />
            </button>
            <div aria-live="polite" aria-atomic="true">
              <span>
                {index + 1} / {images.length}
              </span>
              {view.title}
            </div>
            <button aria-label="Next screenshot" onClick={() => step(1)}>
              <Glyph name="next" />
            </button>
          </div>
        </article>
      </dialog>
    </>
  );
}
