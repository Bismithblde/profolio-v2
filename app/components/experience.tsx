"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./experience.module.css";

function Marketplace() {
  return (
    <>
      {[
        ["0.08", "4.1"],
        ["0.09", "4.9"],
        ["0.12", "4.7"],
      ].map(([price, rating], i) => (
        <g
          key={price}
          transform={`translate(${90 + 170 * i} 0) rotate(${(i - 1) * 4} 0 150)`}
        >
          <g className={i === 1 ? undefined : styles.fade}>
            <g
              className={styles.enter}
              style={{ animationDelay: i * 0.12 + "s" }}
            >
              <path
                className={i === 1 ? styles.offset : undefined}
                fill="var(--sky-shadow)"
                stroke="none"
                transform="translate(3 4)"
                d="M-73 131L0 77 73 131V218H-73Z"
              />
              <g className={i === 1 ? styles.chosen : undefined}>
                <path fill="#bdddf8" d="M-73 131L0 77 73 131V218H-73Z" />
                <svg
                  x="-65"
                  y="0"
                  width="130"
                  height="215"
                  viewBox="-65 0 130 215"
                  overflow="hidden"
                >
                  <g
                    className={styles.bid}
                    style={{ animationDelay: 1 + i * 0.21 + "s" }}
                  >
                    <rect
                      x="-62"
                      y="39"
                      width="124"
                      height="166"
                      rx="3"
                      fill="#faf9f3"
                    />
                    <text y="81" style={{ fontSize: 33 }}>
                      {price}
                    </text>
                    <text
                      y="112"
                      style={{ font: "16px Arial", fill: "var(--accent)" }}
                    >
                      ★ {rating}
                    </text>
                  </g>
                </svg>
                <path fill="#f8f6ed" d="M-73 131L0 177 73 131V218H-73Z" />
                <path d="M-73 218L-12 170M73 218L12 170" />
                <circle cy="176" r="10" fill="#91c3ef" />
              </g>
            </g>
          </g>
        </g>
      ))}
      <path
        className={styles.ink}
        pathLength="1"
        d="M293 24C245 5 183 31 187 77S272 145 316 107S320 8 253 19"
      />
    </>
  );
}
function Feedback() {
  return (
    <g transform="rotate(-2 260 120)">
      <path className={styles.cut} d="M55 36H481V221H55Z" />
      <path fill="#faf9f3" d="M47 28H473V213H47Z" />
      <g>
        <text x="240" y="84" style={{ font: "21px monospace" }}>
          for (i = 0; i &lt;= n; i++)
        </text>
        <text x="194" y="119" style={{ font: "21px monospace" }}>
          sum += a[i];
        </text>
      </g>
      <path
        className={styles.ink}
        style={{ animationDelay: "1s" }}
        pathLength="1"
        d="M269 92q15 -4 32 0m-14 6q9 40 47 49l-8 -10m8 10 -14 4"
      />
      <text
        className={styles.enter}
        style={{
          animationDelay: "2s",
          font: "italic 22px Georgia",
          fill: "var(--accent)",
        }}
        x="256"
        y="181"
      >
        What happens when i reaches n?
      </text>
    </g>
  );
}
function Editorial() {
  return (
    <>
      <g className={styles.sheet}>
        <rect
          className={styles.cut}
          x="199"
          y="31"
          width="136"
          height="180"
          rx="2"
        />
        <rect x="192" y="24" width="136" height="180" rx="2" fill="#faf9f3" />
        <path d="M211 49H284M211 56H258M211 118H306M211 129H298M211 140H306M211 151H280" />
        <g className={styles.enter} style={{ animationDelay: "1.66s" }}>
          <path fill="#b0d6fb" d="M211 103V68H306V103Z" />
          <path d="M211 102l24 -20 22 18 17 -12 15 14" />
          <circle cx="288" cy="78" r="4" />
        </g>
        <path
          className={styles.ink}
          style={{ animationDelay: "3.45s" }}
          pathLength="1"
          d="M277 174l10 11 23 -28"
        />
      </g>
      <text x="106" y="235" fontStyle="italic">
        Draft
      </text>
      <text x="260" y="235" fontStyle="italic">
        Design
      </text>
      <text x="414" y="235" fontStyle="italic">
        Review
      </text>
    </>
  );
}
const roles = [
  {
    company: "Solana Foundation",
    dates: "Sep to Dec 2026",
    role: "Software Engineering Intern · MLH Fellowship",
    Scene: Marketplace,
    captions: [
      "Bids sealed",
      "Comparing price and reputation",
      "Provider selected",
    ],
    title: "A marketplace for compute",
    copy: "I built a Rust example where providers bid on compute jobs. It ranks offers by price and reputation, holds funds in escrow, and prevents duplicate payouts.",
  },
  {
    company: "CRIZM",
    dates: "2026",
    role: "Machine Learning Researcher · Stony Brook University",
    Scene: Feedback,
    captions: [
      "Reading a code revision",
      "Checking the loop boundary",
      "Feedback ready for review",
    ],
    title: "Feedback on student code",
    copy: "I built a transformer that reads students’ code revisions and suggests feedback. An instructor measured a 32% drop in time spent giving feedback.",
  },
  {
    company: "Necessary Behavior",
    dates: "Feb to Jul 2024",
    role: "Software Engineer Intern",
    Scene: Editorial,
    captions: ["Draft submitted", "Artwork attached", "Design approved"],
    title: "One place to publish",
    copy: "I built a workspace where volunteer writers could draft and review articles, and designers could attach Figma work and track approvals.",
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const [play, setPlay] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const { Scene, captions, company } = roles[active];
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay((n) => n || 1);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    if (panel.current) observer.observe(panel.current);
    return () => observer.disconnect();
  }, []);
  function select(i: number) {
    setActive(i);
    setPlay((n) => n + 1);
  }
  return (
    <section
      className={`page-section ${styles.section}`}
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="page-container">
        <header className="section-heading">
          <h2 id="experience-title">Experience</h2>
        </header>
        <div className={styles.layout}>
          <div
            className={styles.roles}
            role="group"
            aria-label="Select experience"
          >
            {roles.map((r, i) => (
              <button
                type="button"
                key={r.company}
                aria-pressed={i === active}
                aria-controls="experience-panel"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") select(i);
                }}
                onClick={() => select(i)}
              >
                <span className={styles.date}>{r.dates}</span>
                <span className={styles.company}>{r.company}</span>
                <span className={styles.job}>{r.role}</span>
              </button>
            ))}
            <span
              className={styles.arrow}
              aria-hidden="true"
              style={{ transform: `translateY(${active * 100}%)` }}
            >
              →
            </span>
          </div>
          <div id="experience-panel" className={styles.panel} ref={panel}>
            <button
              type="button"
              className={styles.replay}
              data-cursor-label="Replay"
              aria-label={`Replay ${company} illustration`}
              onClick={() => select(active)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") select(active);
              }}
            >
              <span
                key={play}
                className={styles.scene}
                data-ready={play > 0}
                aria-hidden="true"
              >
                <svg viewBox="0 0 520 260">
                  <Scene />
                </svg>
                <span className={styles.caption}>
                  {captions.map((c, i) => (
                    <span key={c} style={{ animationDelay: i * 1.65 + "s" }}>
                      {c}
                    </span>
                  ))}
                </span>
              </span>
            </button>
            <div className={styles.stories} aria-live="polite">
              {roles.map((r, i) => (
                <div key={r.company} aria-hidden={i !== active}>
                  <span className={styles.mobileRole}>
                    {r.dates} · {r.role}
                  </span>
                  <h3>{r.title}</h3>
                  <p>{r.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
