import test from "node:test";

test("a module is written inside the test", async () => {
  const formatter = `data:text/javascript,${encodeURIComponent("export const format = (text) => text;")}`;
  await import(formatter);
});
