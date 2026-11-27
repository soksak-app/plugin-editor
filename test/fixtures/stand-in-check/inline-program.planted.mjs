import { chmodSync, writeFileSync } from "node:fs";
import test from "node:test";

test("a program is written inside the test", () => {
  writeFileSync("tool", "#!/usr/bin/env node\nconsole.log(1);\n");
  chmodSync("tool", 0o755);
});
