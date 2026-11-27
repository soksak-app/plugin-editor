import test from "node:test";

function fakeRuntime() {
  return {};
}

test("an identifier names a stand-in", () => {
  fakeRuntime();
});
