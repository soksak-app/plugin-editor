// The stand-in check of this repository: it finds the stand-ins in the test sources and the records of the tracked files. A test
// judges code only with real inputs (core docs/operations/examples.md#test-kinds), so a module replacement, a timer or global
// replacement, a replaced platform method, a program or module written inside a test and a name that calls a stand-in are findings.
// The rule document is the source of the banned words, so it is not judged; the fixtures of test/fixtures/stand-in-check are the
// planted inputs of test/stand-in-check.test.mjs, so the audit skips them.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STAND_IN_PARTS = new Set(["fake", "fakes", "faked", "faking", "stub", "stubs", "stubbed", "stubbing", "mock", "mocks", "mocked", "mocking"]);
const STAND_IN_FIXTURES = "test/fixtures/stand-in-check/";
// The detector and its self-test hold the words that the detector searches for, such as the banned part names and the planted
// module names, so they are its implementation and not test code that replaces a real input; the rule document is exempt for the same reason.
const DETECTOR_SOURCES = new Set(["scripts/check-stand-ins.mjs", "test/stand-in-check.test.mjs"]);
const RECORD_DOCUMENT = /^(?:docs\/.+\.md|CHANGELOG[^/]*\.md)$/;
const TEST_SOURCE = /^(?:test\/.+|scripts\/.+)\.(?:mjs|js)$/;
const MODULE_REPLACEMENT = /\bmock\.module\b/;
const TIMER_REPLACEMENT = /\bmock\.timers\b|\buseFakeTimers\b|\binstallFakeTimers\b/;
// Global objects that a test replaces by a method mock, by an assignment or by defineProperty.
const GLOBAL_OBJECTS = "globalThis|global|window|self|document|process|console|Date|performance|Math|JSON|Reflect|Intl|crypto|fetch|structuredClone|setTimeout|setInterval|setImmediate|clearTimeout|clearInterval|queueMicrotask";
const GLOBAL_REPLACEMENT = new RegExp(String.raw`\bmock\.method\(\s*(?:${GLOBAL_OBJECTS})\b|\b(?:globalThis|global|window|self)\.[A-Za-z_$][\w$]*\s*=(?!=)|\bdefineProperty\(\s*(?:globalThis|global|window|self)\b`);
// A method of a platform prototype replaced by an assignment, such as Range.prototype.getClientRects.
const PROTOTYPE_REPLACEMENT = /\.prototype\.[A-Za-z_$][\w$]*\s*=(?!=)/;
// A module written as a data URL: its source is program text inside the test.
const INLINE_MODULE = /data:(?:text|application)\/(?:javascript|ecmascript)/;
const SHEBANG_TEXT = /(?:["'`]|\\[nr])\s*#!\/|^\s+#!\//;
const LITERAL_WRITE = /\b(?:writeFileSync|writeFile|WriteFile|fs::write)\(\s*[^,]+,\s*(?:\[\]byte\(\s*|b|r#*)?["'`]/;
const PERMISSION_OR_EXECUTION = /\b(?:chmodSync|chmod|Chmod|set_permissions|spawnSync|execFileSync|execSync|execFile|spawn|Command::new)\b|\bexec\.Command\b|\b0o?7[0-7]{2}\b/;
const PROGRAM_WINDOW = 10;
const PATH_WRITE = /\bPATH\s*=(?!=)|\bPATH["']?\s*:(?!:)|\b(?:setenv|Setenv|set_var|putenv)\(\s*["']PATH["']|\b(?:process\.)?env\.PATH\s*=(?!=)/;
const PATH_PREPEND = /\bdelimiter\b|\+|\bjoin\(|\bJoin\(|\$\{?PATH\b/;
const EXECUTABLE_CREATION = /\bchmod\w*|\bChmod\b|\bset_permissions\b|\b0o?7[0-7]{2}\b|\b(?:copyFileSync|copyFile|cpSync|CopyFile)\b|\bfs::copy\b|\bcp\s/;
const QUOTED_SPECIFIER = /(["'`])([^"'`\s]+)\1/g;

/** The word parts of the identifiers and words of a line, split at digits, camel-case boundaries and every non-letter. */
function standInParts(line) {
  return [...line.matchAll(/[A-Za-z][A-Za-z0-9]*/g)]
    .flatMap(([word]) => word.split(/[0-9]+|(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])|[-_]/))
    .filter((part) => STAND_IN_PARTS.has(part.toLowerCase()));
}

/** The line without the string literals that name a declared dependency or a path below it. */
function withoutDependencyNames(line, dependencies) {
  if (dependencies.size === 0) return line;
  return line.replace(QUOTED_SPECIFIER, (literal, quote, specifier) => {
    const name = specifier.startsWith("@") ? specifier.split("/").slice(0, 2).join("/") : specifier.split("/")[0];
    return dependencies.has(name) ? "" : literal;
  });
}

/** The findings of one file: {file, line, kind, text}, with the 1-based line. */
export function findStandIns(file, text, dependencies = new Set()) {
  const lines = text.split("\n");
  const testSource = TEST_SOURCE.test(file);
  const findings = [];
  lines.forEach((line, index) => {
    const kinds = [];
    if (standInParts(withoutDependencyNames(line, dependencies)).length) kinds.push("stand-in-name");
    if (testSource) {
      if (MODULE_REPLACEMENT.test(line)) kinds.push("module-replacement");
      if (TIMER_REPLACEMENT.test(line)) kinds.push("timer-replacement");
      if (GLOBAL_REPLACEMENT.test(line)) kinds.push("global-replacement");
      if (PROTOTYPE_REPLACEMENT.test(line)) kinds.push("prototype-replacement");
      if (INLINE_MODULE.test(line)) kinds.push("inline-module");
      if (SHEBANG_TEXT.test(line) || (LITERAL_WRITE.test(line) &&
        lines.slice(index, index + PROGRAM_WINDOW).some((next) => PERMISSION_OR_EXECUTION.test(next)))) kinds.push("inline-program");
      if (PATH_WRITE.test(line) && PATH_PREPEND.test(line) && EXECUTABLE_CREATION.test(text)) kinds.push("path-tool");
    }
    for (const kind of kinds) findings.push({ file, line: index + 1, kind, text: line.trim() });
  });
  return findings;
}

/** The names of the packages that the manifests of the files declare; an unreadable manifest is a finding. */
function declaredDependencies(files, readSource, findings) {
  const names = new Set();
  for (const file of files.filter((candidate) => candidate === "package.json" || candidate.endsWith("/package.json"))) {
    let manifest;
    try { manifest = JSON.parse(readSource(file)); }
    catch (error) {
      findings.push({ file, line: 0, kind: "unreadable", text: error?.message ?? String(error) });
      continue;
    }
    for (const field of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
      for (const name of Object.keys(manifest[field] ?? {})) names.add(name);
    }
  }
  return names;
}

/** The findings of the tracked files: test sources and records, except the planted fixtures and the rule document. */
export function auditStandIns(files, readSource = (file) => readFileSync(path.join(ROOT, file), "utf8")) {
  const findings = [];
  const dependencies = declaredDependencies(files, readSource, findings);
  for (const file of [...new Set(files)].sort()) {
    if (file.startsWith(STAND_IN_FIXTURES) || DETECTOR_SOURCES.has(file) || file === "docs/operations/examples.md" || file === "docs/operations/examples.ko.md") continue;
    if (!TEST_SOURCE.test(file) && !RECORD_DOCUMENT.test(file)) continue;
    let text;
    try { text = readSource(file); }
    catch (error) {
      findings.push({ file, line: 0, kind: "unreadable", text: error?.message ?? String(error) });
      continue;
    }
    if (text.includes("\0")) continue;
    findings.push(...findStandIns(file, text, dependencies));
  }
  return findings;
}

/**
 * The failures of the findings against the held list: test/stand-ins.json names each file and kind with the count of its stand-ins and
 * the reason they are held. A finding whose file and kind the list does not hold for its count fails, and so does a held count that no
 * finding matches, so the entry is removed with its last stand-in.
 */
export function heldFailures(findings, held) {
  const found = new Map();
  for (const { file, kind } of findings) {
    const key = `${file} ${kind}`;
    found.set(key, (found.get(key) ?? 0) + 1);
  }
  const failures = [];
  const keys = new Set([...found.keys(), ...Object.entries(held).flatMap(([file, kinds]) => Object.keys(kinds).map((kind) => `${file} ${kind}`))]);
  for (const key of [...keys].sort()) {
    const [file, kind] = [key.slice(0, key.lastIndexOf(" ")), key.slice(key.lastIndexOf(" ") + 1)];
    const count = found.get(key) ?? 0;
    const entry = held[file]?.[kind];
    const heldCount = entry?.count ?? 0;
    if (count !== heldCount) failures.push(`${file} ${kind}: ${count} found, ${heldCount} held in test/stand-ins.json`);
  }
  return failures;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const tracked = execFileSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean);
  const findings = auditStandIns(tracked);
  const held = JSON.parse(readFileSync(path.join(ROOT, "test/stand-ins.json"), "utf8"));
  const failures = heldFailures(findings, held);
  for (const failure of failures) console.error(failure);
  if (failures.length > 0) process.exitCode = 1;
}
