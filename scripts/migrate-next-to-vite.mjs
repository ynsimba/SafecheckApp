#!/usr/bin/env node
/**
 * Migration script: Next.js → React Router + Vite
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SKIP_DIRS = new Set(["node_modules", "dist", ".next", ".git", "app", "src"]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) files.push(full);
  }
  return files;
}

function migrate(content, filePath) {
  let c = content;

  // Remove Next.js client directive
  c = c.replace(/^["']use client["'];\s*\n/gm, "");

  // next/link → react-router-dom
  c = c.replace(/from\s+["']next\/link["']/g, 'from "react-router-dom"');
  c = c.replace(/\bimport Link from ["']next\/link["']/g, 'import { Link } from "react-router-dom"');
  c = c.replace(/<Link(\s)/g, "<Link$1");
  c = c.replace(/\bhref=\{/g, "to={");
  c = c.replace(/\bhref="/g, 'to="');
  c = c.replace(/\bhref='/g, "to='");

  // next/navigation → react-router-dom
  if (c.includes('from "next/navigation"') || c.includes("from 'next/navigation'")) {
    const needsNavigate = /\buseRouter\b/.test(c);
    const needsPathname = /\busePathname\b/.test(c);
    const needsParams = /\buseParams\b/.test(c) && !c.includes("react-router-dom");
    const imports = [];
    if (needsNavigate) imports.push("useNavigate");
    if (needsPathname) imports.push("useLocation");
    if (needsParams) imports.push("useParams");
    if (/\bredirect\b/.test(c)) imports.push("Navigate");
    if (imports.length) {
      c = c.replace(/import\s+\{[^}]+\}\s+from\s+["']next\/navigation["'];?\n?/g, "");
      c = `import { ${imports.join(", ")} } from "react-router-dom";\n` + c;
    } else {
      c = c.replace(/import\s+\{[^}]+\}\s+from\s+["']next\/navigation["'];?\n?/g, "");
    }
    c = c.replace(/\buseRouter\(\)/g, "useNavigate()");
    c = c.replace(/\brouter\.push\(/g, "navigate(");
    c = c.replace(/\brouter\.replace\(/g, "navigate(");
    c = c.replace(/\bconst router = useNavigate\(\)/g, "const navigate = useNavigate()");
    c = c.replace(/\bconst pathname = usePathname\(\)/g, "const { pathname } = useLocation()");
    c = c.replace(/\busePathname\(\)/g, "useLocation().pathname");
  }

  // next/image → local Image component or img
  if (c.includes('from "next/image"') || c.includes("from 'next/image'")) {
    c = c.replace(/import Image from ["']next\/image["'];?\n?/g, 'import { AppImage as Image } from "@/shared/ui/AppImage";\n');
  }

  // next/font - remove (handled in index.html)
  c = c.replace(/import\s+\{[^}]+\}\s+from\s+["']next\/font[^"']*["'];?\n?/g, "");

  // export type / import type - strip for JS compatibility in vite
  c = c.replace(/^import type \{[^}]+\} from [^;]+;\n/gm, "");
  c = c.replace(/^import \{([^}]*)\btype\b([^}]*)\} from/gm, (match, a, b) => {
    const inner = (a + b).replace(/\btype\s+/g, "").replace(/,\s*,/g, ",");
    return `import {${inner}} from`;
  });
  c = c.replace(/^export type \{[^}]+\} from [^;]+;\n/gm, "");
  c = c.replace(/^export type \* from [^;]+;\n/gm, "");

  return c;
}

const files = walk(ROOT);
let changed = 0;
for (const file of files) {
  const original = fs.readFileSync(file, "utf8");
  const updated = migrate(original, file);
  if (updated !== original) {
    fs.writeFileSync(file, updated);
    changed++;
  }
}
console.log(`Migrated ${changed} / ${files.length} files`);
