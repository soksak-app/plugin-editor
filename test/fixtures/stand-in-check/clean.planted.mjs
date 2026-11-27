import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("a real file is read", () => {
  assert.equal(readFileSync(new URL("./input.txt", import.meta.url), "utf8"), "input\n");
});
