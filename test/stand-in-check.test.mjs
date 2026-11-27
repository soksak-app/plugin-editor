// The stand-in check of this repository: each planted file of test/fixtures/stand-in-check holds one kind of stand-in at a known line,
// and the repository's own test sources and records hold none.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { auditStandIns, findStandIns, heldFailures } from "../scripts/check-stand-ins.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const planted = (name) => readFileSync(new URL(`./fixtures/stand-in-check/${name}`, import.meta.url), "utf8");
const findingsOf = (name) => findStandIns(`test/${name}`, planted(name)).map(({ line, kind }) => `${line} ${kind}`);

test("a module replacement is found at the line that calls it", () => {
  assert.deepEqual(findingsOf("module-replacement.planted.mjs"), ["4 stand-in-name", "4 module-replacement"]);
});

test("a timer replacement is found at the line that enables it", () => {
  assert.deepEqual(findingsOf("timer-replacement.planted.mjs"), ["4 stand-in-name", "4 timer-replacement"]);
});

test("a replacement of a global is found at each line that assigns it", () => {
  assert.deepEqual(findingsOf("global-replacement.planted.mjs"), ["4 global-replacement", "5 global-replacement"]);
});

test("a replacement of a platform method on a prototype is found at its line", () => {
  assert.deepEqual(findingsOf("prototype-replacement.planted.mjs"), ["4 prototype-replacement"]);
});

test("an identifier that names a stand-in is found at its line", () => {
  assert.deepEqual(findingsOf("identifier.planted.mjs"), ["3 stand-in-name", "8 stand-in-name"]);
});

test("a module written inside a test as a data URL is found at its line", () => {
  assert.deepEqual(findingsOf("inline-module.planted.mjs"), ["4 inline-module"]);
});

test("a program written inside a test and made executable is found at its line", () => {
  assert.deepEqual(findingsOf("inline-program.planted.mjs"), ["5 inline-program"]);
});

test("a test that reads a real file has no finding", () => {
  assert.deepEqual(findingsOf("clean.planted.mjs"), []);
});

test("a string that names a declared dependency is no finding, and an undeclared name is", () => {
  const text = 'import lib from "mock-lib";\n';
  assert.deepEqual(findStandIns("test/x.test.mjs", text, new Set(["mock-lib"])), []);
  assert.deepEqual(findStandIns("test/x.test.mjs", text, new Set()).map(({ kind }) => kind), ["stand-in-name"]);
});

test("the planted fixtures are not audited as repository sources", () => {
  const files = ["test/fixtures/stand-in-check/module-replacement.planted.mjs", "test/fixtures/stand-in-check/identifier.planted.mjs"];
  assert.deepEqual(auditStandIns(files), []);
});

test("a finding that the held list does not name fails, and a held count that no finding matches fails", () => {
  const found = [{ file: "test/a.test.mjs", line: 1, kind: "global-replacement", text: "" }, { file: "test/a.test.mjs", line: 2, kind: "global-replacement", text: "" }];
  assert.deepEqual(heldFailures(found, {}), ["test/a.test.mjs global-replacement: 2 found, 0 held in test/stand-ins.json"]);
  assert.deepEqual(heldFailures(found, { "test/a.test.mjs": { "global-replacement": { count: 3, reason: "x" } } }),
    ["test/a.test.mjs global-replacement: 2 found, 3 held in test/stand-ins.json"]);
  assert.deepEqual(heldFailures(found, { "test/a.test.mjs": { "global-replacement": { count: 2, reason: "x" } } }), []);
  assert.deepEqual(heldFailures([], { "test/b.test.mjs": { "inline-module": { count: 1, reason: "x" } } }),
    ["test/b.test.mjs inline-module: 0 found, 1 held in test/stand-ins.json"]);
});

test("the repository's test sources and records hold no stand-in beyond the held list", () => {
  const tracked = execFileSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean);
  const held = JSON.parse(readFileSync(new URL("./stand-ins.json", import.meta.url), "utf8"));
  assert.deepEqual(heldFailures(auditStandIns(tracked), held), []);
});
