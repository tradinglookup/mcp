#!/usr/bin/env node
// Validate server.json v2.2.0 constraints and optionally stamp the numeric GitHub repository.id.
// Usage:
//   node scripts/stamp-repo-id.mjs [numeric_github_repo_id] [--check-only]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SERVER_JSON = join(ROOT, 'server.json');

const args = process.argv.slice(2);
const checkOnly = args.includes('--check-only');
const idArg = args.find((a) => !a.startsWith('--')) || process.env.GITHUB_REPOSITORY_ID || '';

const doc = JSON.parse(readFileSync(SERVER_JSON, 'utf8'));

if (doc.$schema !== 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json') {
  throw new Error('Unexpected $schema in server.json');
}
if (doc.name !== 'io.github.tradinglookup/data') {
  throw new Error('server.json name must use exact lowercase namespace io.github.tradinglookup/data');
}
if (typeof doc.description !== 'string' || doc.description.length === 0 || doc.description.length > 100) {
  throw new Error(`server.json description must be 1..100 chars (got ${doc.description?.length ?? 0})`);
}
if (!doc.repository || doc.repository.url !== 'https://github.com/tradinglookup/mcp' || doc.repository.source !== 'github') {
  throw new Error('server.json repository must point to https://github.com/tradinglookup/mcp (source: github)');
}

if (idArg) {
  if (!/^[0-9]+$/.test(idArg)) {
    throw new Error(`GitHub repository id must be numeric digits, got: ${idArg}`);
  }
  doc.repository.id = idArg;
  if (!checkOnly) {
    writeFileSync(SERVER_JSON, `${JSON.stringify(doc, null, 2)}\n`, 'utf8');
  }
}

console.log(`server.json OK: ${doc.name}@${doc.version} (desc ${doc.description.length}/100 chars, repo id=${doc.repository.id || 'unset'})`);
