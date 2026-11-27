import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, type CaseBlock } from "../../../content/projects";
import { ProjectLinks, Skills } from "../../../components/projects";
import { FluxMap } from "../../../components/flux-map";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? { title: project.title, description: project.lead ?? project.summary } : {};
}

function CaseContent({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "subsection":
      return (
        <section className="case-subsection">
          <h3>{block.title}</h3>
          {block.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
      );
    case "table":
      return (
        <table className="results-table">
          <thead>
            <tr>{block.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.map(([label, ...values]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {values.map((value, index) => <td key={block.columns[index + 1]}>{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "walkthrough":
      return (
        <figure className="case-visual">
          <figcaption>{block.caption}</figcaption>
          <ol className="flow">{block.steps.map(step => <li key={step}>{step}</li>)}</ol>
        </figure>
      );
    case "flux-map":
      return <FluxMap />;
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="wrap detail" id="main" tabIndex={-1}>
      <a className="back" href="/#projects">Back to projects</a>
      <header className="detail-header">
        <h1>{project.title}</h1>
        <p className="detail-summary">{project.lead ?? project.summary}</p>
        <Skills items={project.skills} />
        <ProjectLinks project={project} />
      </header>
      <div className="case-body">
        {project.sections.map(section => (
          <section className="case-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.blocks.map((block, index) => <CaseContent key={index} block={block} />)}
          </section>
        ))}
      </div>
    </main>
  );
}
