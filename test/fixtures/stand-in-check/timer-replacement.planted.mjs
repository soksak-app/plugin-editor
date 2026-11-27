import test from "node:test";

test("a timer is replaced", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
});
