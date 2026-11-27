import assert from "node:assert/strict";
import { projects } from "../content/projects.ts";
import { experience, introduction } from "../content/profile.ts";
import { existsSync } from "node:fs";

const origin = process.argv[2] ?? "http://127.0.0.1:3000";
const escapeHtml = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");

async function get(path) {
  const response = await fetch(new URL(path, origin), { cache: "no-store" });
  assert.equal(response.status, 200, path);
  return response.text();
}

function includes(html, value) {
  assert.ok(html.includes(escapeHtml(value)), `Missing: ${value}`);
}

const home = await get("/");
assert.equal(projects.length, 13);
assert.equal((home.match(/<article class="project">/g) ?? []).length, 13);
const hero = home.slice(home.indexOf('<section class="hero"'), home.indexOf('id="experience"'));
for (const paragraph of introduction) includes(hero, paragraph);
assert.match(hero, /href="#experience">View experience/);
assert.match(hero, /<svg class="armillary"[^>]+aria-hidden="true" focusable="false"/);
assert.doesNotMatch(hero, /FluxGuard|<figure|href="\/projects\//);
if (existsSync("public/resume.pdf")) {
  assert.match(hero, /href="\/resume.pdf">View résumé/);
  const resume = await fetch(new URL("/resume.pdf", origin));
  assert.equal(resume.status, 200);
  assert.match(resume.headers.get("content-type"), /application\/pdf/);
  assert.equal(Buffer.from(await resume.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");
}
for (const value of [
  "Iowa State University", "Master of Science in Computer Science", "Ames, Iowa | Aug 2024–May 2026",
  "Savitribai Phule Pune University", "Bachelor of Engineering in Electronics & Telecommunication",
  "Pune, India | Jul 2018–May 2022", "mailto:shounakrajendrapowar96@gmail.com",
  "https://www.linkedin.com/in/shounak-powar", "https://github.com/Shounak96",
  "For software engineering and applied AI opportunities, you can reach me by email or connect with me on LinkedIn.",
]) includes(home, value);
for (const { title, meta, points } of experience) {
  for (const value of [title, meta, ...points]) includes(home, value);
}
let lastSection = 0;
for (const id of ["experience", "projects", "education", "contact"]) {
  const section = home.indexOf(`id="${id}"`);
  assert.ok(section > lastSection, `Section missing or out of order: ${id}`);
  assert.ok(home.includes(`href="/#${id}"`));
  lastSection = section;
}
let lastProject = 0;
for (const project of projects) {
  const path = `/projects/${project.slug}/`;
  const cardAt = home.indexOf(`href="${path}"`);
  assert.ok(cardAt > lastProject, `Project missing or out of order: ${project.slug}`);
  lastProject = cardAt;
  const card = home.slice(cardAt, home.indexOf("</article>", cardAt));
  const common = [project.title, project.summary, project.github, ...project.skills];
  for (const value of common) includes(card, value);
  const direct = await get(path.slice(0, -1));
  const refresh = await get(path);
  assert.equal(direct, refresh, path);
  for (const value of [project.title, project.lead ?? project.summary, project.github, ...project.skills, "Back to projects"]) {
    includes(refresh, value);
  }
  for (const section of project.sections) {
    includes(refresh, section.title);
    for (const block of section.blocks) {
      if (block.type === "paragraph") includes(refresh, block.text);
      if (block.type === "subsection") {
        includes(refresh, block.title);
        for (const paragraph of block.paragraphs) includes(refresh, paragraph);
      }
      if (block.type === "table") {
        for (const column of block.columns) assert.ok(refresh.includes(`<th scope="col">${escapeHtml(column)}</th>`));
        for (const value of block.rows.flat()) includes(refresh, value);
      }
    }
  }
  assert.ok(refresh.includes('href="/#projects"'));
}
assert.equal((await fetch(new URL("/projects/unknown/", origin))).status, 404);
const retiredRoute = "/projects/original-engineering-portfolio";
assert.ok(!home.includes(retiredRoute));
assert.equal((await fetch(new URL(retiredRoute, origin))).status, 404);
assert.equal((await fetch(new URL(retiredRoute + "/", origin))).status, 404);
console.log(`Verified homepage anchors, content and links, and direct and repeated loads for ${projects.length} case studies.`);
