#!/usr/bin/env node
// Writes a share page for every project in README.md, at p/<id>/index.html.
//
// Each page is only a <head> for link previews: og: and twitter: tags with the
// project's name, tagline and screenshot. Anyone who opens it is sent straight
// on to the gallery at #<id>, where the card opens. The ids come from
// showcase-parse.js, the same code the gallery uses, so they always match.
//
// Pages for projects no longer in the README are removed. The site's address
// comes from CNAME. Run it from anywhere: node scripts/build-project-pages.js

'use strict';

const fs = require('fs');
const path = require('path');
const { parseReadme } = require('../showcase-parse.js');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'p');

const cname = fs.readFileSync(path.join(ROOT, 'CNAME'), 'utf8').trim();
const SITE = `https://${cname}/`;
const SITE_NAME = 'Agentics NZ';
// Used only when a project has no screenshot.
const FALLBACK_IMAGE = `${SITE}screenshots/agentics-logo.png`;

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// README inline markdown down to the plain text a preview card shows.
function plainText(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function page(project) {
  const url = `${SITE}p/${project.id}/`;
  // Preview cards show this as their heading, e.g. "Agentics NZ Showcase | A Colour".
  const title = `${SITE_NAME} Showcase | ${project.name}`;
  const description = plainText(project.tagline || project.fields.description || '')
    || 'A project built by the Agentics NZ community using AI agents.';
  const image = project.image ? new URL(project.image.src, SITE).href : FALLBACK_IMAGE;
  const imageAlt = project.image && project.image.alt ? project.image.alt : project.name;
  // Relative, so the page also works from a fork's own Pages address.
  const target = `../../#${project.id}`;
  const e = escapeHtml;

  return `<!DOCTYPE html>
<!-- Generated from README.md by scripts/build-project-pages.js. Do not edit: changes are overwritten. -->
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${e(title)}</title>
<meta name="description" content="${e(description)}" />
<link rel="canonical" href="${e(url)}" />
<link rel="icon" type="image/png" href="https://agentics.org.nz/content/images/size/w256h256/2026/02/agentics-logo-enhanced-removebg-preview.png" />

<meta property="og:site_name" content="${e(SITE_NAME)}" />
<meta property="og:type" content="website" />
<meta property="og:title" content="${e(title)}" />
<meta property="og:description" content="${e(description)}" />
<meta property="og:url" content="${e(url)}" />
<meta property="og:image" content="${e(image)}" />
<meta property="og:image:alt" content="${e(imageAlt)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${e(title)}" />
<meta name="twitter:description" content="${e(description)}" />
<meta name="twitter:image" content="${e(image)}" />

<meta http-equiv="refresh" content="0; url=${e(target)}" />
<script>location.replace(${JSON.stringify(target).replace(/</g, '\\u003c')});</script>
</head>
<body>
<p><a href="${e(target)}">${e(project.name)}</a> on the Agentics NZ Showcase.</p>
</body>
</html>
`;
}

const categories = parseReadme(fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8'));
const projects = categories.flatMap(c => c.projects);

fs.mkdirSync(OUT, { recursive: true });
const keep = new Set();
let written = 0;
for (const project of projects) {
  keep.add(project.id);
  const dir = path.join(OUT, project.id);
  const file = path.join(dir, 'index.html');
  const html = page(project);
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === html) continue;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, html);
  written++;
}

let removed = 0;
for (const entry of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (entry.isDirectory() && !keep.has(entry.name)) {
    fs.rmSync(path.join(OUT, entry.name), { recursive: true, force: true });
    removed++;
  }
}

console.log(`${projects.length} projects: ${written} page(s) written, ${removed} removed.`);
