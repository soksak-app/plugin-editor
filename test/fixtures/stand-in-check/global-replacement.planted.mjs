import test from "node:test";

test("a global is replaced", () => {
  globalThis.fetch = async () => ({ ok: false });
  Object.defineProperty(globalThis, "window", { value: {}, configurable: true });
});
