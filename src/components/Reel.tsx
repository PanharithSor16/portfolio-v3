import { useEffect, useRef, type ReactNode } from "react";

/** Must match the horizontal-film media query in index.css. */
const SIDEWAYS =
  "(min-width: 900px) and (min-aspect-ratio: 5/4) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

/**
 * The strip of film. On wide screens it is pinned, and scrolling down winds it sideways.
 * On narrow screens, or with reduced motion, it is a normal page that runs top to bottom.
 */
function Reel({ children }: { children: ReactNode }) {
  const reelRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reel = reelRef.current;
    const strip = stripRef.current;
    if (!reel || !strip) return;
    const sideways = window.matchMedia(SIDEWAYS);

    const travel = () => Math.max(0, strip.offsetWidth - document.documentElement.clientWidth);

    const wind = () => {
      strip.style.transform = sideways.matches
        ? `translate3d(${-Math.min(window.scrollY, travel())}px, 0, 0)`
        : "";
    };

    const measure = () => {
      reel.style.height = sideways.matches ? `${travel() + window.innerHeight}px` : "";
      wind();
    };

    const windTo = (frame: HTMLElement, behavior: ScrollBehavior) => {
      // Centre the frame, or show its start if it is wider than the screen.
      const margin = Math.max(24, (document.documentElement.clientWidth - frame.offsetWidth) / 2);
      window.scrollTo({ top: frame.offsetLeft - margin, behavior });
    };

    const frameFor = (hash: string) =>
      hash.length > 1 ? strip.querySelector<HTMLElement>(`#${CSS.escape(hash.slice(1))}`) : null;

    // The browser can't scroll to a frame that is moved by a transform, so links do it here.
    const onClick = (event: MouseEvent) => {
      if (!sideways.matches || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const frame = link && frameFor(link.hash);
      if (!frame) return;
      event.preventDefault();
      history.pushState(null, "", link.hash);
      windTo(frame, "smooth");
      frame.tabIndex = -1;
      frame.focus({ preventScroll: true });
    };

    const onHistory = () => {
      const frame = sideways.matches && frameFor(location.hash || "#top");
      if (frame) windTo(frame, "instant");
    };

    // Tabbing to a link in a frame that is off screen winds that frame into view.
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (!sideways.matches || !target.matches("a")) return;
      const { left, right } = target.getBoundingClientRect();
      const frame = target.closest<HTMLElement>(".frame");
      if (frame && (left < 0 || right > window.innerWidth)) windTo(frame, "instant");
    };

    // A sideways swipe on a trackpad should move the film too.
    const onWheel = (event: WheelEvent) => {
      if (!sideways.matches || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      window.scrollBy({ top: event.deltaX, behavior: "instant" });
    };

    measure();
    if (location.hash) onHistory();

    const resize = new ResizeObserver(measure);
    resize.observe(strip);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", wind, { passive: true });
    window.addEventListener("popstate", onHistory);
    sideways.addEventListener("change", measure);
    strip.addEventListener("click", onClick);
    strip.addEventListener("focusin", onFocus);
    reel.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", wind);
      window.removeEventListener("popstate", onHistory);
      sideways.removeEventListener("change", measure);
      strip.removeEventListener("click", onClick);
      strip.removeEventListener("focusin", onFocus);
      reel.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div ref={reelRef}>
      <div className="gate">
        <main ref={stripRef} className="strip">
          <div className="holes" aria-hidden="true" />
          <div className="frames">{children}</div>
          <div className="holes" aria-hidden="true" />
        </main>
      </div>
    </div>
  );
}

export default Reel;
