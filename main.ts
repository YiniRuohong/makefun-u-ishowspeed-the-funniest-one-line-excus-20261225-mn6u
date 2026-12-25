import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, resolve as resolvePath } from "node:path";
import { pathToFileURL } from "node:url";

import { sentence } from "./sentence.ts";
import { kv } from "./log.ts";

export function validateEntry(text: string): { ok: boolean; length: number; error?: string } {
  const length = text.length;
  if (length < 1) return { ok: false, length, error: "empty" };
  if (length > 199) return { ok: false, length, error: "too-long" };
  if (/\s$/.test(text)) return { ok: false, length, error: "trailing-whitespace" };
  return { ok: true, length };
}

export function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const target = isAbsolute(outPath) ? outPath : resolvePath(outPath);
  mkdirSync(dirname(target), { recursive: true });

  const check = validateEntry(sentence);
  if (!check.ok) {
    throw new Error("invalid entry: " + check.error + " (length " + check.length + ")");
  }
  if (/\s$/.test(sentence) || sentence.length < 1 || sentence.length > 199) {
    throw new Error("assertion failed: sentence must have no trailing whitespace and be 1-199 chars");
  }

  writeFileSync(target, sentence + "\n", "utf8");
  console.log(sentence);
  console.log(kv("length", check.length));
}

if (import.meta.url === pathToFileURL(resolvePath(process.argv[1])).href) {
  main();
}