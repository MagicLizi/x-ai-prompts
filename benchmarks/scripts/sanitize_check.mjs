#!/usr/bin/env node
/**
 * Public-repo sanitization & privacy gate.
 * Scans all text files in the repository (except .git/ and this script itself)
 * for accidental local paths, credentials, emails, WeChat IDs, or optional local blocklist terms.
 *
 * Optional local-only blocklist (gitignored): .sanitize-blocklist.local (one plain keyword per line)
 *
 * Exit 0 = CLEAN, Exit 1 = LEAK DETECTED (blocks commit/push)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SELF_REL = "benchmarks/scripts/sanitize_check.mjs";
const SKIP_DIRS = new Set([".git", "node_modules", ".tmp"]);

const STRUCTURAL_RULES = [
  { name: "macOS local home path", re: /\/Users\/[A-Za-z0-9._-]+\//g },
  { name: "Linux local home path", re: /\/home\/[A-Za-z0-9._-]+\//g },
  { name: "Windows local home path", re: /[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\/g },
  { name: "WeChat internal wxid", re: /\bwxid_[A-Za-z0-9_-]{4,}\b/g },
  { name: "OpenAI / xAI / Anthropic style secret", re: /\b(sk-[A-Za-z0-9_-]{18,}|xai-[A-Za-z0-9_-]{18,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16})\b/g },
  { name: "Private key header", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: "Email address", re: /\b[A-Za-z0-9._%+-]+@(?!example\.com\b|users\.noreply\.github\.com\b)[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g }
];

function loadLocalBlocklist() {
  const p = path.join(ROOT, ".sanitize-blocklist.local");
  if (!fs.existsSync(p)) return [];
  return fs
    .readFileSync(p, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    const rel = path.relative(ROOT, full).replace(/\\/g, "/");
    if (ent.isDirectory()) {
      if (rel === "benchmarks/.tmp") continue;
      walk(full, out);
    } else if (ent.isFile()) {
      if (rel === SELF_REL || ent.name === ".sanitize-blocklist.local") continue;
      if (/\.(md|json|mjs|js|ts|py|txt|yml|yaml|sh)$/i.test(ent.name)) {
        out.push({ full, rel });
      }
    }
  }
  return out;
}

const localTerms = loadLocalBlocklist();
const files = walk(ROOT);
const findings = [];

for (const { full, rel } of files) {
  const content = fs.readFileSync(full, "utf8");
  const lines = content.split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    for (const rule of STRUCTURAL_RULES) {
      rule.re.lastIndex = 0;
      const m = rule.re.exec(line);
      if (m) {
        findings.push({ file: rel, line: idx + 1, rule: rule.name, sample: m[0].slice(0, 32) });
      }
    }
    for (const term of localTerms) {
      if (line.toLowerCase().includes(term.toLowerCase())) {
        findings.push({ file: rel, line: idx + 1, rule: "local-blocklist", sample: "[REDACTED_TERM]" });
      }
    }
  }
}

if (findings.length > 0) {
  console.error(`SANITIZE_CHECK_FAILED: ${findings.length} potential leak(s) found:`);
  for (const f of findings) {
    console.error(`  - ${f.file}:${f.line} [${f.rule}] (${f.sample})`);
  }
  process.exit(1);
}

console.log(`SANITIZE_CHECK_OK: scanned ${files.length} files, 0 leaks detected.`);
