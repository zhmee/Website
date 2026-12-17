import { useEffect, useRef, useState } from "react";
import "./App.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiZoomIn } from "react-icons/fi";

const BASE = import.meta.env.BASE_URL;
const RESUME = `${BASE}Michelle_Resume.pdf`;
const DIVIDER = `${BASE}Divider.svg`;
const NAME = "Michelle ";
const EMAIL = "mz625@cornell.edu";
const LINKEDIN = "https://www.linkedin.com/in/michelle-zhao1/";

// Divider
function SectionDivider() {
  return (
    <div className="divider-seam" aria-hidden="true">
      <img className="divider" src={DIVIDER} alt="" />
    </div>
  );
}

// Scroll progress indicator
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;

        setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      });
    };

    update();

    window.addEventListener("scroll", update, {
      passive: true,
    });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="scroll-progress"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}

// Experience data
const experiences = [
  {
    role: "Software Development Engineering Intern",
    company: "Amazon",
    dates: "Jun – Aug 2026",
    kind: "Internship",
    image: `${BASE}images/Amazon.png`,
    imageAlt: "Machine learning forecasting pipeline",
    description: [
      "Built and deployed a Python forecasting model to predict operational volumes.",
      " Validated performance through backtesting and automated the forecasting pipeline.",
    ],
  },
  {
    role: "Research Assistant",
    company: "NSF REU · UMBC",
    dates: "Summer 2025",
    kind: "Research",
    image: `${BASE}images/UMBC.png`,
    imageAlt: "Research poster",
    description: [
      "Developed PyTorch-based machine learning models to improve real-time imaging for proton beam radiotherapy",
      "Preprocessed and analyzed data and tuned models, increasing accuracy from 56% to 74%",
      "Co-authored a research paper on neural network denoising for proton beam radiotherapy",
    ],
  },
  {
    role: "Course Consultant",
    company: "Cornell University · CS 3110",
    dates: "Aug 2025 – Present",
    kind: "Teaching",
    imageAlt: "Functional programming course",
    description:
      "Help students develop their functional programming skills through office hours and course support.",
  },
];

const projects = [
  {
    title: "FloraSense",
    category: "AI / Full-Stack",
    videoId: "bneQWj1GAnw",
    videoCover: `${BASE}images/FloraSense.png`,
    summary:
      "A full-stack, user-centered flower gifting platform that turns natural language queries into personalized flower recommendations and visualizations, using TF-IDF, SVD, RAG, GloVe, and LLMs. \n\n Users can input any occasion, purpose, or preferences to receive flower gift suggestions or even explore the hidden meanings of their favorite flower combinations by creating their own bouquet in the bouquet builder!",
    tags: ["Python", "React", "RAG", "NLP", "LLMs"],
    link: "https://florasense.4300showcase.infosci.cornell.edu/",
    github: "https://github.com/zhmee/FloraSense",
  },
  {
    title: "CamlNom",
    category: "Software",
    videoId: "jeUbrv5UHGo",
    videoCover: `${BASE}images/camlNom.png`,
    summary:
      "An OCaml dining exploration tool that helps students filter Cornell Dining options by cuisine and dietary restrictions. Features real-time menu updates via web scraping, community ratings and reviews, and customizable “plates” for sharing meal combinations. \n\n This project was inspired by my time at Cornell, dining with my friends and the process we always went through discussing our dining options and finding somewhere that satisfied all of our preferences!",
    tags: ["OCaml", "Web Scraping", "Full-Stack"],
    link: "https://github.com/zhmee/CamlNom",
    github: "https://github.com/zhmee/CamlNom",
  },
  {
    title: "Cornell AutoBoat Website",
    category: "Web",
    image: `${BASE}images/CornellAB.png`,
    summary:
      "Led development of Cornell University AutoBoat Student Project Team's new full-stack team website, built with React, Next.js, TypeScript, and CSS, with API integration. \n\n This website was created to show off the team's technical projects, assist with recruitment, and also entered into the annual International RoboBoat competition.",
    tags: ["React", "Next.js", "TypeScript", "API Integration"],
    link: "https://www.cornellautoboat.com/",
    embed: true,
    github: "https://github.com/nlin0/cornellautoboat",
  },
]

// Image with placeholder fallback
function Photo({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  return !src || failed ? (
    <div
      className={`photo-placeholder ${className}`}
      role="img"
      aria-label={`${alt} — add your photo`}
    >
      <small>Picture</small>
    </div>
  ) : (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

// Click a picture to view it full screen
function ExpandableImage({ src, alt }) {
  const dialogRef = useRef(null);

  return (
    <>
      <button
        type="button"
        className="image-expand"
        onClick={() => dialogRef.current.showModal()}
        aria-label={`Enlarge image: ${alt}`}
      >
        <Photo src={src} alt={alt} className="experience-image" />
        <span className="image-expand-tag" aria-hidden="true">
          <FiZoomIn />
          Enlarge
        </span>
      </button>

      {/* Clicking anywhere (or pressing Esc) closes it */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={() => dialogRef.current.close()}
        aria-label={alt}
      >
        <img src={src} alt={alt} />
        <button type="button" className="lightbox-close" aria-label="Close">
          ×
        </button>
      </dialog>
    </>
  );
}

// Heading code
function SectionHeading({ title, description }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
      </div>

      {description && <p>{description}</p>}
    </div>
  );
}
//video covers
function VideoCover({ videoId, cover, title }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="showcase-image"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="video-cover"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} video`}
    >
      <Photo
        src={cover}
        alt={`${title} video cover`}
        className="showcase-image"
      />
      <span className="video-play" aria-hidden="true">
        ▶
      </span>
    </button>
  );
}

// Inclusion of site embedding
function SiteEmbed({ url, cover, title }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <iframe className="showcase-image site-embed" src={url} title={title} />
    );
  }

  return (
    <button
      type="button"
      className="video-cover"
      onClick={() => setOpen(true)}
      aria-label={`Open ${title} here`}
    >
      <Photo
        src={cover}
        alt={`${title} screenshot`}
        className="showcase-image"
      />
      <span className="site-embed-tag" aria-hidden="true">
        Click to explore the site
      </span>
    </button>
  );
}

//  Project showcases
function ProjectShowcase({ project, index, total }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `project-notes-${index}`;

  return (
    <article
      className={`project-showcase ${
        index % 2 ? "project-showcase--light" : "project-showcase--dark"
      }`}
    >
      <div className="project-showcase-inner">
        <div className="project-meta">
          <span>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <span>{project.category}</span>
        </div>

        <h3>{project.title}</h3>

        <p className="project-summary">{project.summary}</p>

        <div className="project-image-frame">
          {project.videoId ? (
            <VideoCover
              videoId={project.videoId}
              cover={project.videoCover || project.image}
              title={project.title}
            />
          ) : project.embed ? (
            <SiteEmbed
              url={project.link}
              cover={project.image}
              title={project.title}
            />
          ) : (
            <Photo
              src={project.image}
              alt={`${project.title} screenshot`}
              className="showcase-image"
            />
          )}
        </div>

        <div className="showcase-bottom">
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            )}
            {project.link && project.link !== project.github && (
              <a href={project.link} target="_blank" rel="noreferrer">
                Live site ↗
              </a>
            )}
          </div>
        </div>

        {expanded && project.details && (
          <div className="showcase-notes" id={panelId}>
            <p>{project.details}</p>

            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                View project ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

// Main screen
export default function App() {
  const [tab, setTab] = useState("work");
  return (
    <>
      <ScrollProgress />

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top">
            {NAME}
            <span className="wordmark-dot">.</span>
          </a>

          <nav aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#work" onClick={() => setTab("work")}>
              Work
            </a>
            <a href="#work" onClick={() => setTab("projects")}>
              Projects
            </a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            className="header-resume"
            href={RESUME}
            target="_blank"
            rel="noreferrer"
          >
            Résumé ↗
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Michelle</h1>

            <p className="hero-description">
              I'm a student double majoring in Computer Science and Operations
              Research & Engineering at Cornell University. I enjoy solving
              technically challenging problems and building impactful software,
              with interests spanning full-stack development, machine learning,
              and AI.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#work"
                onClick={() => setTab("projects")}
              >
                Explore my projects! ↗
              </a>

              <a
                className="button button-outline"
                href={RESUME}
                target="_blank"
                rel="noreferrer"
              >
                View résumé ↗
              </a>
            </div>
            <div className="hero-socials">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a href={`mailto:${EMAIL}`} aria-label="Email" title="Email">
                <FiMail />
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-photo-back" aria-hidden="true" />

            <div className="hero-photo-frame">
              <Photo
                src={`${BASE}images/Cornell.png`}
                alt="Cornell campus, photographed by Michelle Zhao"
                className="hero-photo"
              />
              <span className="photo-credit">Photo of Cornell by Me!</span>
            </div>

            <div className="interest-note">
              <span className="note-title">Cornell University</span>
              <span>College of Engineering</span>
              <span>
                Double Major: Computer Science, Operations Research &
                Engineering
              </span>
              <span>Graduating Dec. 2027</span>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ABOUT */}
        <section
          className="content-section page-width about-section"
          id="about"
        >
          <div className="about-layout">
            <div className="about-copy">
              <p>
                I'm looking for software engineering roles where I can build
                products people actually use. I like building full software
                applications, from data and models to the interface, and I enjoy
                working on problems that are technically challenging.
              </p>

              <p>
                I learn best on collaborative teams that give real ownership and
                value clear communication. Outside of coursework, I enjoy
                working on personal projects and watching Formula 1 races on the
                weekends!
              </p>

              <div className="about-facts">
                <div>
                  <span>STUDYING</span>
                  <strong>Computer Science + ORIE @ Cornell University</strong>
                </div>

                <div>
                  <span>LOOKING FOR</span>
                  <strong>Software Engineering Roles</strong>
                </div>

                <div>
                  <span>Graduating</span>
                  <strong>Dec. 2027</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* WORK + PROJECTS (toggle) */}
        <section
          className={`work-section ${
            tab === "projects" ? "work-section--dark" : ""
          }`}
          id="work"
        >
          <div className="page-width">
            <div
              className="work-toggle"
              role="group"
              aria-label="Choose work or projects"
            >
              <button
                type="button"
                id="tab-work"
                aria-pressed={tab === "work"}
                onClick={() => setTab("work")}
              >
                Work
              </button>
              <button
                type="button"
                id="tab-projects"
                aria-pressed={tab === "projects"}
                onClick={() => setTab("projects")}
              >
                Projects
              </button>
            </div>
          </div>

          {tab === "work" ? (
            <div className="page-width" id="panel-work">
              <SectionHeading title="Work & Experiences" />

              <div className="experience-list">
                {experiences.map((job, index) => (
                  <article
                    className="experience-item"
                    key={`${job.company}-${index}`}
                  >
                    <div className="experience-date">{job.dates}</div>

                    <div className="experience-main">
                      <span className="experience-kind">{job.kind}</span>
                      <h3>{job.role}</h3>
                      <p className="experience-company">{job.company}</p>
                      <ul className="experience-description">
                        {[].concat(job.description).map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    {job.image && (
                      <div className="experience-image-frame">
                        <ExpandableImage
                          src={job.image}
                          alt={job.imageAlt || job.company}
                        />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div id="panel-projects">
              <div className="page-width projects-intro">
                <SectionHeading title="Selected projects" />
              </div>

              {projects.map((project, index) => (
                <ProjectShowcase
                  key={project.title}
                  project={project}
                  index={index}
                  total={projects.length}
                />
              ))}
            </div>
          )}
        </section>

        <SectionDivider />

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="page-width contact-inner">
            <p>Have an opportunity? I'd love to hear from you!</p>

            <a className="button button-primary" href={`mailto:${EMAIL}`}>
              Contact
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <span>
          © {new Date().getFullYear()} {NAME}
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}