import { useEffect, useRef } from "react";

type Point = { x: number; y: number; time: number };

// Store only the most recent brush length, even on high polling rate mice.
const lifetime = 180;
const maxLength = 145;

export default function BrushTrail() {
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const stroke = path.current;
    if (!stroke || !window.matchMedia("(any-pointer: fine)").matches) return;

    let points: Point[] = [];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const now = performance.now();
      const left: string[] = [];
      const right: string[] = [];
      let length = 0;
      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        const age = (now - p.time) / lifetime;
        if (age >= 1 || length > maxLength) {
          points = points.slice(i + 1);
          break;
        }
        const a = points[i - 1] ?? p;
        const b = points[i + 1] ?? p;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const taper = Math.min(1 - age, 1 - length / maxLength);
        const width = 6 * taper / (Math.hypot(dx, dy) || 1);
        left.push(`${p.x - dy * width},${p.y + dx * width}`);
        right.push(`${p.x + dy * width},${p.y - dx * width}`);
        length += Math.hypot(p.x - a.x, p.y - a.y);
      }
      if (points.length < 2) {
        stroke.removeAttribute("d");
        return;
      }
      stroke.setAttribute("d", `M${left.join(" ")} ${right.reverse().join(" ")}Z`);
      frame = requestAnimationFrame(draw);
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      points = [];
      stroke.removeAttribute("d");
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.buttons) return;
      const { clientX: x, clientY: y } = event;
      const time = performance.now();
      const last = points.at(-1);
      if (last) {
        const distance = Math.hypot(x - last.x, y - last.y);
        if (distance < 2) return;
        if (time - last.time > 70 || distance > maxLength) reset();
      }
      points.push({ x, y, time });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("mouseleave", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <svg className="brush-trail" aria-hidden="true">
      <path ref={path} />
    </svg>
  );
}
