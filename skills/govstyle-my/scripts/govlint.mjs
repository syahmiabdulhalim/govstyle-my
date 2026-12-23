#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const official = args.includes('--official');
const targets = args.filter((arg) => arg !== '--official');

if (targets.length === 0) {
  console.error('Usage: node govlint.mjs <file-or-directory> [--official]');
  process.exit(2);
}

const extensions = new Set(['.html', '.htm', '.css', '.vue', '.blade.php', '.jsx', '.tsx']);
let failures = 0;
let warnings = 0;
let checked = 0;

async function collect(target) {
  const info = await stat(target);
  if (info.isFile()) return [target];
  const entries = await readdir(target, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) files.push(...await collect(full));
    else if ([...extensions].some((ext) => entry.name.endsWith(ext))) files.push(full);
  }
  return files;
}

function report(level, file, rule, message) {
  if (level === 'FAIL') failures += 1;
  else warnings += 1;
  console.log(`${level} ${file} [${rule}] ${message}`);
}

function lineOf(content, index) {
  return content.slice(0, index).split('\n').length;
}

// shortcut: reads single-class rules in the page's own <style> only, use a rendered check for external CSS or utility classes.
function findNestedCard(content) {
  const css = [...content.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((match) => match[1]).join('\n');
  const boxed = new Set();
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!/(?:^|;)\s*border\s*:\s*(?!0|none)/.test(body) || !/border-radius\s*:/.test(body)) continue;
    for (const selector of selectors.split(',')) {
      const name = selector.trim().match(/^\.([\w-]+)$/)?.[1];
      if (name) boxed.add(name);
    }
  }
  const stack = [];
  for (const match of content.matchAll(/<(\/?)(div|section|article|aside)\b([^>]*)>/gi)) {
    if (match[1]) {
      stack.pop();
      continue;
    }
    const classes = match[3].match(/\bclass=["']([^"']*)["']/i)?.[1].split(/\s+/) ?? [];
    const inner = classes.find((name) => boxed.has(name));
    const outer = stack.findLast(Boolean);
    if (inner && outer) return { inner, outer, index: match.index };
    stack.push(inner);
  }
  return null;
}

for (const target of targets) {
  let files;
  try {
    files = await collect(target);
  } catch (error) {
    console.error(`Cannot read ${target}: ${error.code === 'ENOENT' ? 'no such file or directory' : error.message}`);
    process.exit(2);
  }
  for (const file of files) {
    checked += 1;
    const rawContent = await readFile(file, 'utf8');
    const content = rawContent
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    const lower = content.toLowerCase();
    const isComponent = /\.(vue|jsx|tsx|blade\.php)$/.test(file);
    const isHtml = isComponent || /\.html?$/.test(file);
    // Components are fragments: page metadata only applies when they render <html>.
    const isPage = isHtml && (!isComponent || /<html\b/i.test(content));
    // Case matters in components: <Input> is a custom component, <input> is the element.
    const flags = isComponent ? 'g' : 'gi';
    // Attribute text may contain ">" inside quotes or arrow functions.
    const openTag = (name) => new RegExp(`<${name}\\b(?:=>|"[^"]*"|'[^']*'|[^>"'])*>`, flags);
    // Spread attributes may supply alt or a label that static checks cannot see.
    const hasSpread = (tag) => /\{\s*\.\.\.|\bv-bind\s*=/.test(tag);

    if (/linear-gradient|radial-gradient|conic-gradient/.test(lower)) {
      report('FAIL', file, 'no-gradient', 'Decorative gradients are blocked by the Reflex gates. Use a flat surface and borders.');
    }
    if (/transition\s*:\s*["'`]?all\b/.test(lower)) {
      report('FAIL', file, 'no-transition-all', 'Never use transition: all. Name the properties that change.');
    }
    if (/width\s*:\s*["'`]?100vw/.test(lower)) {
      report('WARN', file, '100vw-risk', '100vw can cause horizontal overflow when a scrollbar is present.');
    }
    if (/outline\s*:\s*["'`]?(none|0)\b/.test(lower) && !lower.includes(':focus-visible')) {
      report('FAIL', file, 'focus-visible', 'Focus outline is removed without a :focus-visible replacement.');
    }
    if (!official) {
      const brandingContexts = [
        ...content.matchAll(/<title>[^<]*(mygov|jata negara|national emblem|logo kementerian|ministry logo)[^<]*<\/title>/gi),
        ...content.matchAll(/<(?:header|h1|h2)[^>]*>[\s\S]{0,300}?(mygov|jata negara|national emblem|logo kementerian|ministry logo)[\s\S]{0,120}?<\/(?:header|h1|h2)>/gi),
        ...content.matchAll(/<img[^>]+(?:alt|src)=["'][^"']*(mygov|jata-negara|national-emblem|logo-kementerian|ministry-logo)[^"']*["'][^>]*>/gi),
        ...content.matchAll(/(?:class|id)=["'][^"']*(mygov|jata-negara|national-emblem|logo-kementerian|ministry-logo)[^"']*["']/gi)
      ];
      if (brandingContexts.length > 0) {
        report('FAIL', file, 'official-branding', `Official government identity used as branding near line ${lineOf(content, brandingContexts[0].index)}. Re-run with --official only when authorised.`);
      }
    }
    if (isHtml && /(data contoh|example data|contoh sahaja|demo)/i.test(content) && !/\bDEMO\b/.test(content)) {
      report('FAIL', file, 'demo-label', 'Example or demo content must carry a visible DEMO label.');
    }
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(content)) {
      report('WARN', file, 'emoji-icon', 'Emoji found. Use inline SVG icons and text on main actions.');
    }

    if (isPage) {
      if (!/<html[^>]+lang=/i.test(content)) report('FAIL', file, 'html-lang', 'Missing lang attribute on <html>.');
      if (!/name=["']viewport["']/i.test(content)) report('FAIL', file, 'viewport', 'Missing viewport meta tag.');
      if (!/<title>[^<]+<\/title>/i.test(content)) report('WARN', file, 'title', 'Missing or empty <title>.');
    }

    if (isHtml) {
      for (const match of content.matchAll(openTag('img'))) {
        if (!/\balt\s*=/.test(match[0]) && !hasSpread(match[0])) {
          report('FAIL', file, 'img-alt', `Image near line ${lineOf(content, match.index)} has no alt attribute.`);
        }
      }
      for (const match of content.matchAll(openTag('input'))) {
        const tag = match[0];
        if (/type=["'](hidden|submit|button)["']/i.test(tag) || hasSpread(tag)) continue;
        const id = tag.match(/\bid=["'{]([^"'}]+)["'}]/i)?.[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const hasLabel = id && new RegExp(`<label[^>]+for=["'{]${id}["'}]`, 'i').test(content);
        const wrapped = /<label[^>]*>[\s\S]{0,300}$/i.test(content.slice(Math.max(0, match.index - 300), match.index));
        if (!hasLabel && !wrapped && !/aria-label\s*=|aria-labelledby\s*=/.test(tag)) {
          report('WARN', file, 'input-label', `Input near line ${lineOf(content, match.index)} may not have a programmatic label.`);
        }
      }
    }


    if (/(animation|transition)\s*:/.test(lower) && !lower.includes('prefers-reduced-motion')) {
      report('WARN', file, 'reduced-motion', 'Motion is defined without a prefers-reduced-motion fallback.');
    }
    if (isHtml) {
      for (const match of content.matchAll(new RegExp(`${openTag('button').source}([\\s\\S]*?)</button>`, flags))) {
        const text = match[1].replace(/<[^>]+>/g, '').trim();
        if (!text && !/aria-label\s*=|aria-labelledby\s*=|title\s*=/.test(match[0])) {
          report('FAIL', file, 'icon-button-name', `Icon-only button near line ${lineOf(content, match.index)} has no accessible name.`);
        }
      }
      for (const match of content.matchAll(new RegExp(`${openTag('table').source}([\\s\\S]*?)</table>`, flags))) {
        if (!/<caption\b/i.test(match[1]) && !/aria-label\s*=|aria-labelledby\s*=/.test(match[0])) {
          report('WARN', file, 'table-caption', `Table near line ${lineOf(content, match.index)} has no caption or accessible label.`);
        }
      }
    }

    if (isPage) {
      const fontNames = /font(?:-family)?\s*:[^;}]*\b(?:poppins|inter)\b/.test(lower);
      const loadsFonts = /@font-face|@import|rel=["']?stylesheet|@vite|<script[^>]+src=/.test(lower);
      if (fontNames && !loadsFonts) {
        report('WARN', file, 'font-not-loaded', 'Poppins or Inter is named but never loaded, so most users will see a system font.');
      }
      const nested = findNestedCard(content);
      if (nested) report('WARN', file, 'nested-card', `Boxed ".${nested.inner}" sits inside boxed ".${nested.outer}" near line ${lineOf(content, nested.index)}. Separate it with a rule or spacing.`);
    }

    const hexCount = (content.match(/#[0-9a-f]{3,8}\b/gi) || []).length;
    if (hexCount > 12) {
      report('WARN', file, 'token-discipline', `${hexCount} hard-coded hex colours found. Prefer semantic tokens and keep literals in the token block.`);
    }
  }
}

console.log(`\nChecked ${checked} file(s): ${failures} FAIL, ${warnings} WARN.`);
process.exit(failures > 0 ? 1 : 0);
