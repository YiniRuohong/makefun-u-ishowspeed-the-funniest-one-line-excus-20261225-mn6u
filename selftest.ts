import { validateEntry } from "./main.ts";

const cases: Array<{ name: string; input: string; expectOk: boolean }> = [
  { name: "empty", input: "", expectOk: false },
  { name: "too-long", input: "x".repeat(200), expectOk: false },
  { name: "trailing-space", input: "hang on ", expectOk: false },
  { name: "valid", input: "I hit snooze on myself.", expectOk: true },
];

let pass = true;
for (const c of cases) {
  const r = validateEntry(c.input);
  const good = r.ok === c.expectOk;
  if (!good) pass = false;
  console.log((good ? "ok" : "FAIL") + " - " + c.name + " (length " + r.length + ")");
}
console.log(pass ? "PASS" : "FAIL");
if (!pass) process.exit(1);