#!/usr/bin/env node
/**
 * Smoke-check the published UI artifact: no unresolved ~icons/, required
 * files present in the pack tarball, and publishConfig-style exports intact.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distJs = join(root, "dist", "index.js");

execFileSync("pnpm", ["run", "build"], { cwd: root, stdio: "inherit" });

const bundle = readFileSync(distJs, "utf8");
// Inlined icon modules may keep `// ~icons/...` comments; fail only on live imports.
if (/from\s+["']~icons\//.test(bundle) || /import\s+["']~icons\//.test(bundle)) {
  console.error("verify-pack: dist/index.js still contains unresolved ~icons/ imports");
  process.exit(1);
}

const packDir = mkdtempSync(join(tmpdir(), "vedhaslabs-ui-pack-"));
try {
  const packed = execFileSync("pnpm", ["pack", "--pack-destination", packDir], {
    cwd: root,
    encoding: "utf8",
  }).trim();
  const tarballLine = packed
    .split("\n")
    .map((line) => line.trim())
    .find((line) => line.endsWith(".tgz"));
  if (!tarballLine) {
    console.error("verify-pack: could not locate pack tarball in output:\n", packed);
    process.exit(1);
  }
  const tarball = tarballLine.startsWith("/") ? tarballLine : join(packDir, tarballLine);
  const listing = execFileSync("tar", ["-tzf", tarball], { encoding: "utf8" });
  const required = [
    "package/dist/index.js",
    "package/dist/index.d.ts",
    "package/src/globals.css",
    "package/src/styles/themes.css",
    "package/LICENSE",
    "package/CHANGELOG.md",
    "package/README.md",
  ];
  for (const path of required) {
    if (!listing.includes(path)) {
      console.error(`verify-pack: missing ${path} in tarball`);
      process.exit(1);
    }
  }

  const pkgJson = execFileSync("tar", ["-xOf", tarball, "package/package.json"], {
    encoding: "utf8",
  });
  const pkg = JSON.parse(pkgJson);
  if (pkg.dependencies?.["@vedhaslabs/hooks"]?.startsWith("workspace:")) {
    console.error(
      "verify-pack: packed package.json still has workspace: protocol for @vedhaslabs/hooks",
    );
    process.exit(1);
  }
  if (!pkg.dependencies?.["@vedhaslabs/hooks"]?.startsWith("^")) {
    console.error(
      "verify-pack: expected @vedhaslabs/hooks caret range in packed deps, got",
      pkg.dependencies?.["@vedhaslabs/hooks"],
    );
    process.exit(1);
  }

  console.log("verify-pack: ok");
  console.log(`  tarball: ${tarball}`);
  console.log(`  @vedhaslabs/hooks: ${pkg.dependencies["@vedhaslabs/hooks"]}`);
} finally {
  rmSync(packDir, { recursive: true, force: true });
}
