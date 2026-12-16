#!/usr/bin/env node
/**
 * Fix Tailwind CSS v4 `suggestCanonicalClasses` warnings project-wide.
 *
 * Replaces non-canonical utility classes in @apply blocks and static className
 * strings with the canonical forms from your design system (same logic as
 * `tailwindcss canonicalize`).
 *
 * Usage:
 *   node scripts/fix-tailwind-canonical-classes.mjs           # write fixes
 *   node scripts/fix-tailwind-canonical-classes.mjs --check   # dry run (exit 1 if fixes needed)
 *   node scripts/fix-tailwind-canonical-classes.mjs --verbose
 *   node scripts/fix-tailwind-canonical-classes.mjs --css app/globals.scss
 */

import { __unstable__loadDesignSystem } from '@tailwindcss/node';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const APPLY_RE = /@apply\s+([^;]+);/g;
const CLASSNAME_DOUBLE_RE = /className="([^"]+)"/g;
const CLASSNAME_SINGLE_RE = /className='([^']+)'/g;
const CLASSNAME_STATIC_TEMPLATE_RE = /className=\{`([^`$]+)`\}/g;

const IGNORED_DIRS = new Set(['node_modules', '.next', '.git', 'dist', 'build']);

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const verbose = args.includes('--verbose') || checkOnly;
const cssArgIndex = args.indexOf('--css');
const cssEntry =
  cssArgIndex >= 0 && args[cssArgIndex + 1]
    ? path.resolve(projectRoot, args[cssArgIndex + 1])
    : path.resolve(projectRoot, 'app/globals.scss');

function parseArgs() {
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`fix-tailwind-canonical-classes.mjs

  --check          Report changes without writing files (exit 1 if any fix is needed)
  --css <path>     Tailwind CSS entry (default: app/globals.scss)
  --verbose        Print every replacement
  -h, --help       Show this help
`);
    process.exit(0);
  }
}

function shouldScanFile(filePath) {
  if (filePath.endsWith('.scss')) {
    return filePath.includes(path.sep + 'styles' + path.sep);
  }
  return filePath.endsWith('.tsx');
}

function walkFiles(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walkFiles(full, out);
    } else if (shouldScanFile(full)) {
      out.push(full);
    }
  }
  return out;
}

function collectTokens(content) {
  const tokens = new Set();

  const addFromApply = (_, classes) => {
    for (const tok of classes.trim().split(/\s+/)) {
      if (tok && !tok.includes('${')) tokens.add(tok);
    }
  };

  const addFromClassList = (_, classes) => {
    for (const tok of classes.trim().split(/\s+/)) {
      if (tok) tokens.add(tok);
    }
  };

  content.replace(APPLY_RE, addFromApply);
  content.replace(CLASSNAME_DOUBLE_RE, addFromClassList);
  content.replace(CLASSNAME_SINGLE_RE, addFromClassList);
  content.replace(CLASSNAME_STATIC_TEMPLATE_RE, addFromClassList);

  return tokens;
}

function buildReplacementMap(designSystem, allTokens) {
  const sorted = [...allTokens].sort();
  const map = new Map();

  for (const input of sorted) {
    const [output] = designSystem.canonicalizeCandidates([input]);
    if (output && output !== input) {
      map.set(input, output);
    }
  }

  return map;
}

function transformClassList(classes, map) {
  return classes
    .trim()
    .split(/\s+/)
    .map((tok) => map.get(tok) ?? tok)
    .join(' ');
}

function transformContent(content, map) {
  let out = content.replace(APPLY_RE, (_, classes) => {
    return `@apply ${transformClassList(classes, map)};`;
  });
  out = out.replace(CLASSNAME_DOUBLE_RE, (_, classes) => {
    return `className="${transformClassList(classes, map)}"`;
  });
  out = out.replace(CLASSNAME_SINGLE_RE, (_, classes) => {
    return `className='${transformClassList(classes, map)}'`;
  });
  out = out.replace(CLASSNAME_STATIC_TEMPLATE_RE, (_, classes) => {
    return `className={\`${transformClassList(classes, map)}\`}`;
  });
  return out;
}

/** @returns {[string, string][]} mappings that appear as whole tokens in `classes` */
function replacementsInClassList(classes, map) {
  const tokens = classes.trim().split(/\s+/);
  const hits = [];
  for (const tok of tokens) {
    const to = map.get(tok);
    if (to) hits.push([tok, to]);
  }
  return hits;
}

async function loadDesignSystemFromEntry(entryPath) {
  if (!fs.existsSync(entryPath)) {
    throw new Error(`CSS entry not found: ${entryPath}`);
  }
  const css = fs.readFileSync(entryPath, 'utf8');
  return __unstable__loadDesignSystem(css, { base: path.dirname(entryPath) });
}

async function main() {
  parseArgs();

  console.log(`Loading design system from ${path.relative(projectRoot, cssEntry)}…`);
  const designSystem = await loadDesignSystemFromEntry(cssEntry);

  const files = walkFiles(projectRoot);
  const allTokens = new Set();
  const fileContents = new Map();

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    fileContents.set(file, content);
    for (const tok of collectTokens(content)) allTokens.add(tok);
  }

  console.log(`Scanning ${files.length} files, ${allTokens.size} unique class tokens…`);

  const map = buildReplacementMap(designSystem, allTokens);

  if (map.size === 0) {
    console.log('All scanned classes are already canonical.');
    process.exit(0);
  }

  let changedFileCount = 0;

  for (const file of files) {
    const before = fileContents.get(file);
    const after = transformContent(before, map);
    if (before === after) continue;

    changedFileCount += 1;
    const rel = path.relative(projectRoot, file);

    if (verbose) {
      const reported = new Set();
      for (const match of before.matchAll(APPLY_RE)) {
        for (const [from, to] of replacementsInClassList(match[1], map)) {
          const key = `${from}→${to}`;
          if (!reported.has(key)) {
            reported.add(key);
            console.log(`  ${rel} @apply: ${from} → ${to}`);
          }
        }
      }
    }

    if (!checkOnly) {
      fs.writeFileSync(file, after);
      console.log(`Updated ${rel}`);
    } else {
      console.log(`Would update ${rel}`);
    }
  }

  console.log(
    checkOnly
      ? `\n${changedFileCount} file(s) would change (${map.size} canonical mappings available).`
      : `\nUpdated ${changedFileCount} file(s) using ${map.size} canonical mappings.`,
  );

  if (checkOnly && changedFileCount > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
