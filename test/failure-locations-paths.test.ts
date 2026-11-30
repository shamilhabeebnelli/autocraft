// A path a failure log names counts only when it is the repo's own file.
import assert from "node:assert/strict";
import { test } from "node:test";
import { repoPath } from "../src/core/failure-locations.ts";

test("a dependency's source is not taken for a repo file, whatever its directories are named", () => {
  assert.equal(repoPath("/home/runner/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/tokio-1.0/src/a/b/c/d.rs"), null);
  assert.equal(repoPath("C:\\Users\\runner\\.cargo\\registry\\src\\idx\\dep-1.0\\work\\x\\y\\z.rs"), null);
  assert.equal(repoPath("/home/runner/.rustup/toolchains/stable/lib/rustlib/src/rust/library/core/src/a/b/c/d.rs"), null);
});

test("a path in the runner's checkout is cut to the repo's path", () => {
  assert.equal(repoPath("/home/runner/work/app/app/src/lib.rs"), "src/lib.rs");
  assert.equal(repoPath("D:\\a\\app\\app\\src\\lib.rs"), "src/lib.rs");
});
