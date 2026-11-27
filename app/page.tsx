import { existsSync } from "node:fs";
import { join } from "node:path";
import { experience, introduction } from "../content/profile";
import { projects } from "../content/projects";
import { ProjectCard } from "../components/projects";
import { Armillary } from "../components/armillary";

export default function Home() {
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));

  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="intro">
        <div className="wrap hero-inner">
          <div className="intro">
            <h1 id="intro">Shounak Powar</h1>
            <p className="role">AI &amp; Software Engineer</p>
            <div className="intro-copy">
              {introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="actions">
              <a className="button" href="#experience">View experience</a>
              {hasResume && <a className="button secondary" href="/resume.pdf">View résumé</a>}
            </div>
          </div>
          <Armillary />
        </div>
      </section>

      <section className="wrap section split" id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Work Experience</h2>
        <div className="entries">
          {experience.map(({ title, meta, points }) => (
            <article className="entry" key={title}>
              <h3>{title}</h3>
              <p className="meta">{meta}</p>
              <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title">Projects</h2>
          <div className="project-grid">
            {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className="wrap section split" id="education" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="entries">
          <article className="entry degree">
            <h3>Iowa State University</h3>
            <p>Master of Science in Computer Science</p>
            <p className="meta">Ames, Iowa | Aug 2024–May 2026</p>
            <p>Capstone: <a href="/projects/kingland-document-intelligence/">Kingland — Multimodal Document Intelligence</a></p>
          </article>
          <article className="entry degree">
            <h3>Savitribai Phule Pune University</h3>
            <p>Bachelor of Engineering in Electronics &amp; Telecommunication</p>
            <p className="meta">Pune, India | Jul 2018–May 2022</p>
          </article>
        </div>
      </section>

      <footer id="contact" className="section contact" aria-labelledby="contact-title">
        <div className="wrap split">
          <h2 id="contact-title">Contact</h2>
          <div>
            <p>For software engineering and applied AI opportunities, you can reach me by email or connect with me on LinkedIn.</p>
            <div className="contact-links">
              <a href="mailto:shounakrajendrapowar96@gmail.com">shounakrajendrapowar96@gmail.com</a>
              <a href="https://www.linkedin.com/in/shounak-powar">LinkedIn</a>
              <a href="https://github.com/Shounak96">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
