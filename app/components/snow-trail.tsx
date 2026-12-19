"use client";

import { useEffect, useRef } from "react";

const sizes = [18, 13, 21, 15, 17, 12];

export default function SnowTrail() {
  const layer = useRef<HTMLDivElement>(null);
  const template = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const container = layer.current;
    const flake = template.current;
    if (!container || !flake) return;

    let last: PointerEvent | undefined;
    let distance = 0;
    let lastTime = 0;
    let index = 0;
    const move = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        event.buttons ||
        (event.target instanceof Element && event.target.closest("button, a"))
      ) {
        last = undefined;
        return;
      }
      const { clientX: x, clientY: y, timeStamp: now } = event;
      distance =
        last && now - last.timeStamp < 100
          ? distance + Math.hypot(x - last.clientX, y - last.clientY)
          : 0;
      last = event;
      if (now - lastTime < 68 || distance < 54) return;
      distance = 0;
      lastTime = now;

      if (container.childElementCount >= 8)
        container.firstElementChild?.remove();
      const icon = flake.cloneNode(true) as SVGSVGElement;
      const size = sizes[index % sizes.length];
      const dir = index++ % 2 ? -1 : 1;
      icon.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
      container.append(icon);
      icon.animate(
        [
          { opacity: 0, transform: "scale(.5)" },
          {
            opacity: 0.92,
            transform: "translateY(1px) scale(1)",
            offset: 0.14,
          },
          {
            opacity: 0.8,
            transform: `translate(${dir * 3}px,9px) rotate(${dir * 15}deg)`,
            offset: 0.48,
          },
          {
            opacity: 0,
            transform: `translate(${dir * 8}px,28px) rotate(${dir * 39}deg) scale(.36)`,
          },
        ],
        { duration: 660, easing: "ease-out", fill: "both" },
      ).onfinish = () => icon.remove();
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      container.replaceChildren();
    };
  }, []);

  return (
    <div className="snow-trail" aria-hidden="true">
      <svg ref={template} viewBox="-13 -13 26 26" style={{ display: "none" }}>
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            d="M0 0V-11M-3.3 -8.5 0 -5.5 3.3 -8.5"
          />
        ))}
      </svg>
      <div ref={layer} />
    </div>
  );
}
