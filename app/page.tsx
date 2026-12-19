import Image from "next/image";
import Experience from "./components/experience";

const projects = [
  {
    title: "WAL Project",
    description: "A concurrent key-value store that recovered acknowledged writes after simulated crashes.",
    stack: "C++17 / WinSock2 / WSAPoll / RESP2 / WAL",
    github: "https://github.com/Bismithblde/WAL-Project",
  },
  {
    title: "Interlink",
    description: "Helps commuter students find classmates with shared interests and time to meet.",
    stack: "React / Express / PostgreSQL / Redis / OpenAI",
    live: "https://interlink-web.vercel.app/",
    github: "https://github.com/Bismithblde/Interlink_web",
  },
  {
    title: "BlockedNYC",
    description: "Maps street closures in New York City and routes pedestrians around them.",
    stack: "Next.js / OpenRouteService / PWA",
    github: "https://github.com/Bismithblde/divhacks",
  },
  {
    title: "Flash",
    description: "Real-time classroom quiz generation.",
    stack: "FastAPI / Next.js / Gemini / SQLite",
    github: "https://github.com/Bismithblde/popquiz",
  },
  {
    title: "EcoCart",
    description: "Search 200,000 products and compare the evidence behind sustainability scores.",
    stack: "Next.js / OpenAI / Supabase / Pinecone",
    live: "https://ecocart.rychen.dev/",
    github: "https://github.com/Bismithblde/EcoCart",
  },
  {
    title: "Mineral Water",
    description: "Water comparison and NYC lead-testing data.",
    stack: "Next.js / PostgreSQL / Supabase",
    live: "https://code-a-site-eta.vercel.app/",
    github: "https://github.com/Marreonline0201/code_a_site",
  },
];

const Arrow = () => <span aria-hidden="true">↗</span>;

function NameLine({ children }: { children: string }) {
  return (
    <span className="name-line relative m-0 block p-0 first:z-[1]" aria-hidden="true">
      {Array.from(children).map((letter, index) => (
        <span className="name-letter" key={`${letter}-${index}`}>
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero page-section" aria-labelledby="hero-title">
        <div className="page-container hero-inner">
          <div className="hero-heading">
            <h1 id="hero-title" className="display-name" aria-label="Ryan Chen">
              <NameLine>Ryan</NameLine>
              <NameLine>Chen</NameLine>
            </h1>
            <Image
              className="hero-cat"
              src="/cat-laptop.png"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width: 960px) 45vw, (max-width: 1600px) 32vw, 480px"
              priority
            />
          </div>

          <div className="hero-details">
            <div className="hero-introduction">
              <p className="kinetic-line" aria-label="I build. I design. I ship.">
                <span className="phrase-clip inline-block overflow-clip align-bottom" aria-hidden="true">
                  <span className="kinetic-phrase inline-block transition-[color,transform] duration-300 ease-[var(--ease-out)] hover:translate-x-[0.08em] hover:text-[var(--ink-soft)]">I build.</span>
                </span>{" "}
                <span className="phrase-clip inline-block overflow-clip align-bottom" aria-hidden="true">
                  <span className="kinetic-phrase inline-block text-[var(--accent)] transition-[color,transform] duration-300 ease-[var(--ease-out)] hover:translate-x-[0.08em] hover:text-[var(--ink-soft)]">I design.</span>
                </span>{" "}
                <span className="phrase-clip inline-block overflow-clip align-bottom" aria-hidden="true">
                  <span className="kinetic-phrase inline-block transition-[color,transform] duration-300 ease-[var(--ease-out)] hover:translate-x-[0.08em] hover:text-[var(--ink-soft)]">I ship.</span>
                </span>
              </p>
              <ul className="hero-specialties">
                <li>ML architectures</li>
                <li>AI engineering</li>
                <li>Full-stack development</li>
              </ul>
              <p className="hero-solutions" aria-label="Solutions">
                {Array.from("SOLUTIONS").map((letter, index) => (
                  <span className="solution-letter" aria-hidden="true" key={index}>
                    {letter}
                  </span>
                ))}
              </p>

            </div>

            <div className="hero-links">
              <div className="hero-badges">
                <div className="hero-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>NYC</span>
                </div>
                <div className="hero-badge">@ Stony Brook University</div>
              </div>
            <nav className="wayfinding" aria-label="Page shortcuts">
              <a href="#work" data-cursor-label="View">
                <svg className="wayfinding-glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>View selected projects</span>
              </a>
              <a href="/about#skills" data-cursor-label="Open">
                <svg className="wayfinding-glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                  <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
                </svg>
                <span>Explore my technical stack</span>
              </a>
              <a href="/about" data-cursor-label="Open">
                <svg className="wayfinding-glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" />
                </svg>
                <span>Learn how I work</span>
              </a>
              <a href="#contact" data-cursor-label="Write">
                <svg className="wayfinding-glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>Get in touch</span>
              </a>
            </nav>
            </div>
          </div>
        </div>
      </section>

      <Experience />

      <section id="work" className="projects page-section" aria-labelledby="work-title">
        <div className="page-container">
          <header className="section-heading">
            <h2 id="work-title">Projects</h2>
          </header>

          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-row" key={project.title}>
                <p className="project-index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-stack">{project.stack}</p>
                <div className="project-links">
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer" data-cursor-label="Open">
                      Live site <Arrow />
                    </a>
                  ) : null}
                  <a href={project.github} target="_blank" rel="noreferrer" data-cursor-label="Open">
                    GitHub <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <footer id="contact" className="site-footer" data-animate>
            <p className="footer-statement">Like what you see? Connect with me.</p>
            <div className="footer-links">
              <a href="https://www.linkedin.com/in/bismithblde/" target="_blank" rel="noreferrer">
                LinkedIn <Arrow />
              </a>
              <a href="https://github.com/bismithblde" target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
