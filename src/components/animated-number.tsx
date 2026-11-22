import { useEffect, useRef, useState } from "react";

/** Render the real figure on the server and for assistive technology. */
export function AnimatedNumber({ value }: { value: string }) {
  const element = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = element.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || motion.matches || !("IntersectionObserver" in window)) return;

    const target = Number(value.replace(/[^\d]/g, ""));
    const suffix = value.endsWith("+") ? "+" : "";
    let frame = 0;
    let startedAt: number | undefined;
    setDisplay(`0${suffix}`);

    const tick = (now: number) => {
      startedAt ??= now;
      const progress = Math.min((now - startedAt) / 1800, 1);
      const count = Math.round(target * (1 - (1 - progress) ** 3));
      setDisplay(`${count.toLocaleString("en-GB")}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        frame = requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    observer.observe(node);

    const finish = () => {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      observer.disconnect();
      setDisplay(value);
    };
    motion.addEventListener("change", finish);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", finish);
    };
  }, [value]);

  return (
    <span ref={element} className="relative inline-block tabular-nums">
      <span className="invisible" aria-hidden="true">{value}</span>
      <span aria-hidden="true" className="absolute inset-0">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}