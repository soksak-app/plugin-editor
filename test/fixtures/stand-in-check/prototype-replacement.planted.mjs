import test from "node:test";

test("a platform method is replaced", () => {
  window.Range.prototype.getClientRects = () => [];
});
