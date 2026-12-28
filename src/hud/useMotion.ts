import { useEffect, useState, type RefObject } from "react";

export function useMotion(root: RefObject<HTMLDivElement | null>) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const hud = root.current!;
    const field = hud.querySelector<HTMLElement>(".depth")!;
    function visibility() {
      hud.toggleAttribute("data-hidden", document.hidden);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      field.style.transform =
        "translate3d(" + x * 18 + "px," + y * 11 + "px,0)";
    }
    function reset() {
      field.style.transform = "";
    }
    visibility();
    document.addEventListener("visibilitychange", visibility);
    if (!paused && !reduced) {
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", reset);
    }
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [paused, reduced, root]);
  return { paused, reduced, toggle: () => setPaused((v) => !v) };
}
