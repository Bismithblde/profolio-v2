"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./typing-cat.module.css";

export default function TypingCat() {
  const cat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cat.current;
    if (!element) return;

    let visible = false;
    let lastInput = 0;
    const rest = () => {
      delete element.dataset.typing;
    };
    // Finish the current pair of keystrokes before returning to rest.
    const settle = () => {
      if (performance.now() - lastInput > 180) rest();
    };
    const type = () => {
      if (!visible) return;
      lastInput = performance.now();
      if (!element.dataset.typing) element.dataset.typing = "true";
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) rest();
    });
    observer.observe(element);
    element.addEventListener("animationiteration", settle);
    window.addEventListener("pointermove", type, { passive: true });
    window.addEventListener("scroll", type, { passive: true });
    window.addEventListener("blur", rest);
    return () => {
      observer.disconnect();
      element.removeEventListener("animationiteration", settle);
      rest();
      window.removeEventListener("pointermove", type);
      window.removeEventListener("scroll", type);
      window.removeEventListener("blur", rest);
    };
  }, []);

  return (
    <div className={`hero-cat ${styles.cat}`} ref={cat} aria-hidden="true">
      <Image
        src="/cat-laptop.png"
        alt=""
        width={1536}
        height={1024}
        sizes="(max-width: 960px) 45vw, (max-width: 1600px) 32vw, 480px"
        priority
      />
      <svg
        className={styles.drawing}
        viewBox="0 0 850 567"
        fill="none"
        stroke="#11100f"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          stroke="none"
          fill="#fdfdfd"
          d="M357 259L425 244V258L371 284H350Z"
        />
        <g className={styles.paw}>
          <path
            fill="#fdfdfd"
            strokeWidth="5"
            d="M318 242C343 225 376 230 398 245Q416 258 416 274C416 283 410 287 403 286C400 293 390 295 383 288Q373 290 363 278Q348 262 332 267"
          />
          <path
            stroke="#d9d8cd"
            strokeWidth="4"
            d="M352 265q12 5 18 14m-12-12 9 6"
          />
          <path strokeWidth="3.7" d="M383 288q-5-4-6-10m26 8q-5-2-6-11" />
        </g>
        <g className={styles.ticks} strokeWidth="4.5">
          <path d="M353 293l-13 4m18-12-12-5" />
        </g>
      </svg>
    </div>
  );
}
