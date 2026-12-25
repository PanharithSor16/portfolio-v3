import { useEffect, useRef, useState, type ReactNode } from "react";

type FrameProps = {
  id?: string;
  className?: string;
  labelledBy: string;
  children: ReactNode;
};

/** One exposure on the roll. It stays a negative until it reaches the middle of the screen. */
function Frame({ id, className = "", labelledBy, children }: FrameProps) {
  const ref = useRef<HTMLElement>(null);
  const [developed, setDeveloped] = useState(false);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDeveloped(true);
        observer.disconnect();
      },
      // The huge top and left margins also catch frames a jump has carried past the middle.
      { rootMargin: "99999px -40% -40% 99999px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      data-developed={developed}
      className={`frame ${className}`}
    >
      {children}
    </section>
  );
}

export default Frame;
