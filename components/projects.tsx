import type { Project } from "../content/projects";

export function Skills({ items }: { items: readonly string[] }) {
  return <ul className="skills" aria-label="Skills">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectLinks({ project, caseStudy = false }: { project: Project; caseStudy?: boolean }) {
  return (
    <div className="project-links">
      {caseStudy && <a href={`/projects/${project.slug}/`} aria-label={`Case study: ${project.title}`}>Case study</a>}
      <a href={project.github} aria-label={`GitHub: ${project.title}`}>GitHub</a>
    </div>
  );
}

const motifs: Record<string, React.ReactNode> = {
  "fluxguard": <>
    <path d="M61 57H239M150 57V89H202" />
    {[63, 107, 150, 193, 237].map(x => <circle className="emblem-node" key={x} cx={x} cy="57" r="9" />)}
    <circle className="emblem-node" cx="202" cy="89" r="7" />
  </>,
  "autorag-evalops": <>
    <path d="M106 37h25l30 27h29M106 91h25l30-27" />
    <path className="emblem-node" d="M70 23h36v28H70zM70 77h36v28H70zM190 42h45v44h-45z" />
    <path d="M78 33h20m-20 8h16M78 87h20m-20 8h16M198 53h29m-29 8h29m-29 8h16" />
    <path d="M221 68h6v6h-6z" />
  </>,
  "kingland-document-intelligence": <>
    <path d="M150 42V61H92V82M150 61H208V82M150 61V82" />
    <path className="emblem-node" d="M131 25H169V42H131ZM75 82H109V99H75ZM133 82H167V99H133ZM191 82H225V99H191Z" />
  </>,
  "recruitflow-ai": <>
    <rect className="emblem-node" x="76" y="38" width="91" height="54" rx="3" />
    <path d="m77 40 45 33 44-33M78 90l28-28m59 28-28-28" />
    <path d="M180 84h24q25 0 25-24v-9m-11 11 11-11 11 11M187 96h17q36 0 36-35" />
    <rect className="emblem-node" x="185" y="29" width="50" height="19" rx="3" />
    <path d="M193 38h28" />
  </>,
  "semantic-cache-guardrails": <>
    <path d="M97 38h25l22 26h25M97 90h25l22-26m52 0h35" />
    <path className="emblem-node" d="M67 29h30v18H67zM67 81h30v18H67zM182 44l20 20-20 20-20-20z" />
    <path d="M75 38h14m-14 52h14m100-31-9 10-5-5m50-6 6 6-6 6" />
  </>,
  "autosaddler-local-models": <>
    <path d="M147 33v14l-43 14m43-14 49 14M104 61v14l-29 17m29-17 29 17m63-31v14l-29 17m29-17 29 17" />
    <circle className="emblem-node" cx="147" cy="29" r="7" />
    <circle className="emblem-node" cx="104" cy="63" r="5" />
    <circle className="emblem-node" cx="196" cy="63" r="5" />
    {[75, 133, 167, 225].map(x => <circle className="emblem-node" key={x} cx={x} cy="92" r="5" />)}
  </>,
  "fintrack": <>
    <path className="emblem-node" d="M93 25h114v78H93z" />
    <path d="M106 25v78m10-65h26m-26 9h16m-16 44h79m-74-35v29m0-2 18-9 16 3 17-15 21-11" />
    <circle className="emblem-node" cx="193" cy="51" r="3" />
  </>,
  "yougrow": <>
    <path className="emblem-node" d="M58 37h54v53H58zM123 37h54v53h-54zM188 37h54v53h-54z" />
    <path d="M65 77l14-15 11 10 8-9 7 8m25 6 16-18 13 13 11-9m28-11h32m-32 10h24m-24 10h28" />
    <circle cx="97" cy="51" r="4" /><circle cx="160" cy="51" r="4" />
  </>,
  "multimodal-engagement-prediction": <>
    <path d="M109 36h30l29 28h34M109 91h30l29-27" />
    <path className="emblem-node" d="M67 21h43v30H67zM67 76h43v30H67zM202 49h31v30h-31z" />
    <path d="m73 45 10-10 7 6 7-9 7 12M76 85h24M76 91h18m-18 6h21m8-69h.1m104 43 6-9 5 4 6-7" />
  </>,
  "virtual-snake-game": <>
    <path className="emblem-node" d="M102 22h96v84h-96z" />
    <path opacity=".5" d="M114 22v84m12-84v84m12-84v84m12-84v84m12-84v84m12-84v84m12-84v84M102 34h96m-96 12h96m-96 12h96m-96 12h96m-96 12h96m-96 12h96" />
    <path strokeWidth="5" d="M120 88h24V64h24V40h13" />
    <circle cx="184" cy="40" r="4" /><circle cx="180" cy="88" r="3" />
  </>,
  "checkers-ai": <>
    <path className="emblem-node" d="M102 22h96v84h-96z" />
    <path opacity=".55" d="M126 22v84m24-84v84m24-84v84M102 43h96m-96 21h96m-96 21h96" />
    <path d="M150 78 119 48m31 30 31-30m-62 9v-9h9m44 0h9v9" />
    <ellipse className="emblem-node" cx="150" cy="82" rx="15" ry="10" />
    <ellipse cx="150" cy="80" rx="10" ry="6" />
  </>,
  "eight-puzzle-solver": <>
    <rect className="emblem-node" x="105" y="19" width="90" height="90" rx="3" />
    {Array.from({ length: 8 }, (_, index) => {
      const x = 109 + index % 3 * 28;
      const y = 23 + Math.floor(index / 3) * 28;
      return <g key={index} transform={`translate(${x} ${y})`}>
        <rect width="26" height="26" rx="2" />
        <text x="13" y="18" textAnchor="middle" fill="currentColor" stroke="none" fontSize="13">{index + 1}</text>
      </g>;
    })}
    <rect x="165" y="79" width="26" height="26" rx="2" strokeDasharray="2 3" opacity=".55" />
  </>,
  "c-subset-compiler": <>
    <path d="M118 35v18L90 69m28-16 28 16m-56 0v15l-14 11m14-11 14 11m42-26v15l-14 11m14-11 14 11m4-32h20m-6-6 6 6-6 6" />
    {[ [118, 34], [90, 69], [146, 69], [76, 95], [104, 95], [132, 95], [160, 95] ].map(([x, y]) => (
      <circle className="emblem-node" key={x + "-" + y} cx={x} cy={y} r="4" />
    ))}
    <path className="emblem-node" d="M193 35h43v58h-43z" />
    <path d="M201 46h27m-27 9h19m-19 9h27m-27 9h16m-16 9h23" />
  </>,
};

function ProjectEmblem({ slug }: { slug: string }) {
  return (
    <svg className="emblem" viewBox="0 0 300 128" aria-hidden="true" focusable="false">
      <path className="emblem-frame" d="M7 24V7H24M276 7H293V24M293 104V121H276M24 121H7V104M18 64H282M150 15V113" />
      <circle className="emblem-frame" cx="150" cy="64" r="48" />
      <circle className="emblem-frame" cx="150" cy="64" r="55" />
      <g className="emblem-motif">{motifs[slug]}</g>
    </svg>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.slug}/`;
  return (
    <article className="project">
      <a href={href} className="project-image" aria-label={`Case study illustration: ${project.title}`}>
        <ProjectEmblem slug={project.slug} />
      </a>
      <div className="project-content">
        <h3><a href={href}>{project.title}</a></h3>
        <p>{project.summary}</p>
        <Skills items={project.skills} />
        <ProjectLinks project={project} caseStudy />
      </div>
    </article>
  );
}
