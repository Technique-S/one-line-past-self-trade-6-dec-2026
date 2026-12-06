// v2: same one line, with the written file's size checked as well as its
// contents, so a truncated or doubled write cannot pass the gate unnoticed.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { LINE } from './line.ts';

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function validate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`length outside ${MIN_CHARS}-${MAX_CHARS}: ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error('only white space');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('more than one line');
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = `${outDir}/entry.txt`;
mkdirSync(dirname(file), { recursive: true });
const payload = `${LINE}\n`;
writeFileSync(file, payload, 'utf8');

const back = readFileSync(file, 'utf8');
if (back.length !== payload.length) {
  throw new Error('written size mismatch');
}
const body = back.replace(/\n$/, '');
validate(body);
if (body !== LINE) {
  throw new Error('read-back mismatch');
}
console.log(`wrote ${body.length} chars to ${file}`);