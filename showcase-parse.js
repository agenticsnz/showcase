// Reads README.md into categories and projects, and gives every project its id.
//
// Shared by the gallery page (index.html, as a plain <script>) and by
// scripts/build-project-pages.js (with require), so a project's #anchor and its
// /p/<id>/ share page always come from the same code.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ShowcaseParse = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const IGNORED_SECTIONS = new Set(['categories', 'adding your project']);

  // Split README into logical sections on horizontal rules.
  function splitSections(md) {
    // Normalise newlines and split on --- lines.
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const sections = [];
    let current = [];
    for (const line of lines) {
      if (/^\s*---\s*$/.test(line)) {
        if (current.length) sections.push(current.join('\n'));
        current = [];
      } else {
        current.push(line);
      }
    }
    if (current.length) sections.push(current.join('\n'));
    return sections;
  }

  function parseProject(section, category) {
    const lines = section.split('\n');
    const first = lines.find(l => l.trim().startsWith('### '));
    if (!first) return null;
    const name = first.replace(/^###\s+/, '').trim();

    // Image (first markdown image).
    const imgMatch = section.match(/!\[([^\]]*)\]\(([^)]+)\)/);
    const image = imgMatch ? { alt: imgMatch[1], src: imgMatch[2] } : null;

    // Find tagline: first non-empty, non-heading, non-image, non-bold-field line(s).
    const body = section.replace(first, '').trim();
    const paragraphs = body.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

    let tagline = '';
    const fields = {};
    const links = [];

    for (const p of paragraphs) {
      // Skip pure image paragraphs.
      if (/^!\[[^\]]*\]\([^)]+\)\s*$/.test(p)) continue;

      // Bold-prefixed field, e.g. **Stack:** ...
      const fieldMatch = p.match(/^\*\*([^:*]+):\*\*\s*([\s\S]*)$/);
      if (fieldMatch) {
        const key = fieldMatch[1].trim().toLowerCase();
        const value = fieldMatch[2].trim();
        if (key === 'links') {
          // The list items may be on subsequent lines within this paragraph.
          const listLines = value.split('\n').map(l => l.trim()).filter(l => l.startsWith('-'));
          for (const l of listLines) {
            const item = l.replace(/^-\s*/, '');
            const linkMatch = item.match(/^(\S+)\s*(.*?)\[([^\]]+)\]\(([^)\s]+)\)/);
            if (linkMatch) {
              links.push({
                emoji: linkMatch[1],
                label: (linkMatch[2] || '').replace(/:\s*$/, '').trim(),
                text: linkMatch[3],
                url: linkMatch[4],
              });
            } else {
              const fallback = item.match(/\[([^\]]+)\]\(([^)\s]+)\)/);
              if (fallback) {
                links.push({ emoji: '', label: '', text: fallback[1], url: fallback[2] });
              }
            }
          }
          continue;
        }
        fields[key] = value;
        continue;
      }

      // List-only paragraph (Links: block sometimes separated).
      if (/^-\s+/.test(p)) {
        const listLines = p.split('\n').map(l => l.trim()).filter(l => l.startsWith('-'));
        for (const l of listLines) {
          const item = l.replace(/^-\s*/, '');
          const linkMatch = item.match(/^(\S+)\s*(.*?)\[([^\]]+)\]\(([^)\s]+)\)/);
          if (linkMatch) {
            links.push({
              emoji: linkMatch[1],
              label: (linkMatch[2] || '').replace(/:\s*$/, '').trim(),
              text: linkMatch[3],
              url: linkMatch[4],
            });
          }
        }
        continue;
      }

      if (!tagline) tagline = p;
    }

    return { name, category, image, tagline, fields, links };
  }

  function parse(md) {
    const sections = splitSections(md);
    const categories = [];
    let current = null;

    for (const section of sections) {
      // Strip fenced code blocks so template snippets inside ``` ``` don't confuse heading detection.
      const trimmed = section.replace(/```[\s\S]*?```/g, '').trim();
      if (!trimmed) continue;

      const h2 = trimmed.match(/^##\s+(.+)$/m);
      const h3 = trimmed.match(/^###\s+(.+)$/m);

      if (h2) {
        const name = h2[1].trim();
        if (IGNORED_SECTIONS.has(name.toLowerCase())) {
          current = null;
          continue;
        }
        const intro = trimmed.replace(h2[0], '').trim();
        current = { name, intro, projects: [] };
        categories.push(current);
        continue;
      }

      if (h3) {
        if (!current) continue;
        const project = parseProject(trimmed, current.name);
        if (project) current.projects.push(project);
      }
    }

    return categories.filter(c => c.projects.length > 0);
  }

  function slugify(s) {
    return s.toLowerCase().trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
  }

  // Give every card a bookmark id from its name, unique across the page
  // (category sections already own their slugs).
  function assignIds(categories) {
    const taken = new Set(categories.map(c => slugify(c.name)));
    for (const c of categories) {
      for (const p of c.projects) {
        const base = p.name.toLowerCase().replace(/[()'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project';
        let id = base, n = 2;
        while (taken.has(id)) id = `${base}-${n++}`;
        taken.add(id);
        p.id = id;
      }
    }
  }

  // The README as the page shows it: Featured pinned first, then the themes in
  // README order, every project with its id. Ids are given out here, before the
  // page shuffles anything, so a repeated name gets the same -2 suffix on every
  // load and in the generated share pages.
  function parseReadme(md) {
    const categories = parse(md);
    categories.sort((a, b) => {
      const af = a.name.toLowerCase() === 'featured' ? 0 : 1;
      const bf = b.name.toLowerCase() === 'featured' ? 0 : 1;
      return af - bf;
    });
    assignIds(categories);
    return categories;
  }

  return { parseReadme, slugify };
});
