import { readFileSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import ts from 'typescript';

const sourceRoot = 'src';
const trackedExtensions = new Set(['.ts', '.tsx', '.css', '.json']);
const failures = [];

function inspectDirectory(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) inspectDirectory(path);
    else if (trackedExtensions.has(extname(path))) inspectFile(path);
  }
}

function inspectFile(path) {
  const contents = readFileSync(path, 'utf8');
  const lines = contents.split(/\r?\n/).length;
  if (lines > 500) failures.push(`${path}: ${lines} lines (limit: 500)`);
  if (!/\.tsx?$/.test(path)) return;
  const source = ts.createSourceFile(path, contents, ts.ScriptTarget.Latest, true,
    path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  if (source.parseDiagnostics.length) failures.push(`${path}: TypeScript syntax errors`);
  function visit(node) {
    if (ts.isFunctionLike(node) && node.body) {
      const start = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
      const end = source.getLineAndCharacterOfPosition(node.end).line + 1;
      if (end - start + 1 > 100) failures.push(`${path}:${start} function spans ${end - start + 1} lines (limit: 100)`);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

inspectDirectory(sourceRoot);
if (failures.length) {
  console.error('Structure check failed:\n' + failures.map((failure) => ' - ' + failure).join('\n'));
  process.exitCode = 1;
} else {
  console.log('Structure check passed: at most 500 lines per file and 100 lines per function.');
}
