import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Trophy,
  X,
  Database,
  Sparkles,
  Award,
  Cpu
} from "lucide-react";
import "./styles.css";

const navItems = ["Home", "About", "Skills", "Experience", "Projects", "Contact"];

const skills = [
  {
    group: "Data & Analytics",
    icon: <BarChart3 />,
    items: [
      "Pandas",
      "NumPy",
      "Excel",
      "Matplotlib",
      "Plotly",
      "EDA",
      "Data Cleaning",
      "SQL"
    ]
  },

  {
    group: "Programming Languages",
    icon: <Database />,
    items: ["Python", "C", "Java"]
  },

  {
    group: "Development",
    icon: <Code2 />,
    items: ["HTML", "CSS", "JavaScript", "React.js", "Git"]
  },

  {
    group: "Core Strengths",
    icon: <BrainCircuit />,
    items: [
      "Self-Motivation",
      "Problem Solving",
      "Communication",
      "Team Collaboration"
    ]
  }
];

const experiences = [
  {
    role: "Data Analyst Intern",
    company: "Bluestock Fintech",
    period: "May 2026 — Jul 2026",
    type: "Remote",
    description:
      "Performed data cleaning, preprocessing, and exploratory data analysis on financial datasets using Python, Pandas, and NumPy. Developed visualizations to analyze NAV trends, AUM growth, and SIP inflows while managing structured data using SQLite and SQLAlchemy."
  },
  {
    role: "Front-End Developer Intern",
    company: "Poorit Technologies",
    period: "Jun 2025 — Jul 2025",
    type: "Remote",
    description:
      "Improved website responsiveness, accessibility, and user experience by developing responsive web interfaces using HTML, CSS, and JavaScript while collaborating with the development team."
  }
];

const projects = [
  {
    number: "01",
    title: "3D Solar System",
    category: "Interactive Web Experience",
    description:
      "An immersive 3D solar system simulation with planetary motion, camera controls, and interactive exploration built for a smooth browser experience.",
    tags: ["JavaScript", "Three.js", "3D"],
    visual: "solar",
    live: "https://3-dsolarsystem-git-main-k-bhavyasres-projects.vercel.app/",
    github: "https://github.com/bhavya110706"
  },

  {
    number: "02",
    title: "Mutual Fund Data Analytics",
    category: "End-to-End Data Project",
    description:
      "A financial analytics pipeline focused on data collection, preprocessing, storage, visualization, and extracting insights from mutual fund datasets.",
    tags: ["Python", "Pandas", "SQLite", "Plotly"],
    visual: "analytics",
    github: "https://github.com/bhavya110706/Bluestock-mf-capstone"
  }
];

function Reveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting &&
            entry.target.classList.add("visible")
        ),
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting &&
            setActive(entry.target.dataset.nav)
        ),
      { rootMargin: "-35% 0px -55% 0px" }
    );

    document
      .querySelectorAll("[data-nav]")
      .forEach((el) => sectionObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* NAVIGATION */}
      <header className="nav-wrap">
        <nav className="nav container">

          <a
            href="#home"
            className="brand"
            onClick={closeMenu}
          >
            B<span>.</span>
          </a>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className={active === item ? "active" : ""}
              >
                {item}
              </a>
            ))}

            <a
              href="/Bhavya_resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume"
            >
              <Download size={15} />
              Resume
            </a>
          </div>

          {/* DARK / LIGHT MODE BUTTON */}
          <div className="nav-actions">

            <button
              className="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀" : "☾"}
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

          </div>

        </nav>
      </header>

      <main>

        {/* HOME */}
        <section
          id="home"
          data-nav="Home"
          className="hero"
        >
          <div className="container hero-grid">

            <Reveal className="hero-copy">

              <p className="eyebrow">
                <span></span> Available for opportunities
              </p>

              <h1>
                Turning <em>data</em> into
                <br />
                meaningful insights.
              </h1>

              <p className="hero-text">
                I'm <strong>K. Bhavyasree</strong>, a Computer Science
                student and aspiring Data Analyst with a passion for solving
                problems, uncovering patterns, and building engaging digital
                experiences.
              </p>

              <div className="hero-actions">

                <a
                  className="btn btn-primary"
                  href="#projects"
                >
                  View my work
                  <ArrowDownRight size={18} />
                </a>

                <a
                  className="btn btn-secondary"
                  href="#contact"
                >
                  Let's connect
                  <ArrowUpRight size={18} />
                </a>

              </div>

              <div className="quick-links">

                <a href="mailto:bhavyasreek2006@gmail.com">
                  <Mail size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/kbhavyasree"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="https://github.com/bhavya110706"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} />
                </a>

              </div>

            </Reveal>

            <Reveal className="portrait-area">

              <div className="portrait-shape"></div>

              <div className="portrait-card">
                <img
                  src="/profile.jpeg"
                  alt="Bhavyasree"
                />
              </div>

              <div className="floating-card experience-card">
                <BriefcaseBusiness size={18} />

                <div>
                  <strong>2</strong>
                  <span>Internships</span>
                </div>
              </div>

              <div className="floating-card achievement-card">
                <Trophy size={18} />

                <div>
                  <strong>2nd & 3rd</strong>
                  <span>Prize Winner</span>
                </div>
              </div>

              <div className="orbit-dot one"></div>
              <div className="orbit-dot two"></div>

            </Reveal>

          </div>

          <div className="scroll-cue">
            <span>Scroll to explore</span>
            <div></div>
          </div>

        </section>

        {/* ABOUT */}
        <section
          id="about"
          data-nav="About"
          className="section about-section"
        >
          <div className="container">

            <Reveal className="section-head split">

              <div>

                <p className="section-label">
                  01 — About me
                </p>

                <h2>
                  Curious by nature.
                  <br />
                  <em>Analytical by mindset.</em>
                </h2>

              </div>

              <p className="side-copy">
                I enjoy transforming raw information into clear stories and
                useful insights. Alongside analytics, I bring hands-on web
                development experience and a curiosity for AI and emerging
                technology.
              </p>

            </Reveal>

            <div className="stats-grid">

              <Reveal>
                <div className="stat-card">
                  <strong>8.29</strong>
                  <span>Current CGPA</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="stat-card">
                  <strong>02</strong>
                  <span>Internship experiences</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="stat-card">
                  <strong>02+</strong>
                  <span>Featured projects</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="stat-card">
                  <strong>02</strong>
                  <span>Competition prizes</span>
                </div>
              </Reveal>

            </div>

          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          data-nav="Skills"
          className="section skills-section"
        >
          <div className="container">

            <Reveal className="section-head">

              <p className="section-label">
                02 — Expertise
              </p>

              <h2>
                Tools I use to
                <br />
                <em>make things happen.</em>
              </h2>

            </Reveal>

            <div className="skills-grid">

              {skills.map((skill, i) => (

                <Reveal key={skill.group}>

                  <article className="skill-card">

                    <div className="skill-icon">

                      {skill.icon}

                      <span>
                        0{i + 1}
                      </span>

                    </div>

                    <h3>
                      {skill.group}
                    </h3>

                    <div className="skill-tags">

                      {skill.items.map((item) => (
                        <span key={item}>
                          {item}
                        </span>
                      ))}

                    </div>

                  </article>

                </Reveal>

              ))}

            </div>

          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          data-nav="Experience"
          className="section experience-section"
        >
          <div className="container">

            <Reveal className="section-head">

              <p className="section-label">
                03 — Experience
              </p>

              <h2>
                Learning through
                <br />
                <em>real-world work.</em>
              </h2>

            </Reveal>

            <div className="timeline">

              {experiences.map((exp, i) => (

                <Reveal key={exp.company}>

                  <article className="experience-item">

                    <div className="timeline-dot"></div>

                    <div className="exp-period">

                      <span>
                        {exp.period}
                      </span>

                      <small>
                        {exp.type}
                      </small>

                    </div>

                    <div className="exp-content">

                      <p className="company">
                        {exp.company}
                      </p>

                      <h3>
                        {exp.role}
                      </h3>

                      <p>
                        {exp.description}
                      </p>

                    </div>

                    <div className="exp-index">
                      0{i + 1}
                    </div>

                  </article>

                </Reveal>

              ))}

            </div>

          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          data-nav="Projects"
          className="section projects-section"
        >
          <div className="container">

            <Reveal className="section-head projects-head">

              <div>

                <p className="section-label">
                  04 — Selected work
                </p>

                <h2>
                  A few things I've
                  <br />
                  <em>built and explored.</em>
                </h2>

              </div>

              <a
                href="https://github.com/bhavya110706"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                See GitHub
                <ArrowUpRight size={18} />
              </a>

            </Reveal>

            <div className="projects-list">

              {projects.map((project) => (

                <Reveal key={project.title}>

                  <article className="project-card">

                    <div
                      className={`project-visual ${project.visual}`}
                    >

                      {project.visual === "solar" && (

                        <div className="solar-graphic">

                          <div className="sun"></div>

                          <div className="orbit orbit-a">
                            <i></i>
                          </div>

                          <div className="orbit orbit-b">
                            <i></i>
                          </div>

                          <div className="orbit orbit-c">
                            <i></i>
                          </div>

                        </div>

                      )}

                      {project.visual === "analytics" && (

                        <div className="chart-graphic">

                          <div className="chart-line"></div>

                          <div className="bars">
                            <i></i>
                            <i></i>
                            <i></i>
                            <i></i>
                            <i></i>
                            <i></i>
                          </div>

                        </div>

                      )}

                      {project.visual === "ai" && (

                        <div className="ai-graphic">

                          <Cpu size={92} />

                          <Sparkles className="spark s1" />
                          <Sparkles className="spark s2" />

                        </div>

                      )}

                    </div>

                    <div className="project-info">

                      <span className="project-number">
                        {project.number}
                      </span>

                      <p className="project-category">
                        {project.category}
                      </p>

                      <h3>
                        {project.title}
                      </h3>

                      <p>
                        {project.description}
                      </p>

                      <div className="project-tags">

                        {project.tags.map((tag) => (
                          <span key={tag}>
                            {tag}
                          </span>
                        ))}

                      </div>

                      <div className="project-links">

                        {project.live && (

                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live demo
                            <ExternalLink size={16} />
                          </a>

                        )}

                        {project.github && (

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View code
                            <Github size={16} />
                          </a>

                        )}

                      </div>

                    </div>

                  </article>

                </Reveal>

              ))}

            </div>

          </div>
        </section>

        {/* EDUCATION + RECOGNITION */}
        <section className="section education-section">

          <div className="container">

            {/* EDUCATION */}
            <Reveal>

              <p className="section-label">
                05 — Education
              </p>

              <div className="education-timeline">

                <div className="education-card">

                  <div className="education-icon">
                    <GraduationCap />
                  </div>

                  <div className="education-year">
                    <span>2023 — 2027</span>
                  </div>

                  <div className="education-details">

                    <h3>
                      B.Tech in Computer Science & Engineering
                    </h3>

                    <p>
                      Sri Venkateswara College of Engineering and Technology,
                      Chittoor
                    </p>

                    <strong>
                      CGPA: 8.29
                    </strong>

                  </div>

                </div>

                <div className="education-card">

                  <div className="education-icon">
                    <GraduationCap />
                  </div>

                  <div className="education-year">
                    <span>2021 — 2023</span>
                  </div>

                  <div className="education-details">

                    <h3>
                      Intermediate Education
                    </h3>

                    <p>
                      Sri Vivekananda Junior College, Chittoor
                    </p>

                  </div>

                </div>

                <div className="education-card">

                  <div className="education-icon">
                    <GraduationCap />
                  </div>

                  <div className="education-year">
                    <span>Schooling</span>
                  </div>

                  <div className="education-details">

                    <h3>
                      School Education
                    </h3>

                    <p>
                      Sri Chaitanya School
                    </p>

                  </div>

                </div>

              </div>

            </Reveal>

            {/* RECOGNITION */}
            <Reveal>

              <div className="recognition-section">

                <p className="section-label">
                  06 — Recognition
                </p>

                <div className="recognition-list">

                  <div>

                    <Award />

                    <p>
                      <strong>
                        2nd Prize — CSP Expo
                      </strong>

                      <span>
                        Automated Lighting & Climate Control System for Poultry Farm
                      </span>
                    </p>

                  </div>

                  <div>

                    <Award />

                    <p>
                      <strong>
                        3rd Prize — AI Ignite Hackathon
                      </strong>

                      <span>
                        AI-powered Job Recommender Web Application
                      </span>
                    </p>

                  </div>

                  <div>

                    <Sparkles />

                    <p>
                      <strong>
                        Top 3 Writer — TheFavouriteTales
                      </strong>

                      <span>
                        Selected among the Top 3 Writers and became a Co-Author of
                        "Unbounded Expressions."
                      </span>
                    </p>

                  </div>

                  <div>

                    <Sparkles />

                    <p>
                      <strong>
                        Generative AI Workshop
                      </strong>

                      <span>
                        Participated in a workshop conducted at VIT Vellore
                      </span>
                    </p>

                  </div>

                </div>

              </div>

            </Reveal>

          </div>

        </section>

        {/* CONTACT */}
        <section
          id="contact"
          data-nav="Contact"
          className="contact-section"
        >

          <div className="container contact-inner">

            <Reveal>

              <p className="section-label light">
                07 — Contact
              </p>

              <h2>
                Let's build something
                <br />
                <em>meaningful together.</em>
              </h2>

              <p>
                Have an opportunity, project, or idea?
                I'd love to hear from you.
              </p>

              <a
                className="contact-email"
                href="mailto:bhavyasreek2006@gmail.com"
              >
                bhavyasreek2006@gmail.com
                <ArrowUpRight />
              </a>

            </Reveal>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <div className="container footer-inner">

          <a
            href="#home"
            className="brand"
          >
            B<span>.</span>
          </a>

          <p>
            © {new Date().getFullYear()} K. Bhavyasree.
            Built with curiosity.
          </p>

          <div>

            <a
              href="https://www.linkedin.com/in/kbhavyasree"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/bhavya110706"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        </div>

      </footer>

    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);