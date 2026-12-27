import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, watch } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL("../", import.meta.url));
const src = join(root, "src");
const temporary = join(root, ".build-tmp");
const output = join(root, "build");

function build() {
  rmSync(temporary, { recursive: true, force: true });
  try {
    const compiler = spawnSync(process.execPath, [
      require.resolve("typescript/bin/tsc"),
      "--project", join(root, "tsconfig.json"),
      "--outDir", temporary,
    ], { cwd: root, stdio: "inherit" });
    if (compiler.error) throw compiler.error;
    if (compiler.status !== 0) throw new Error("UI type check failed.");

    for (const path of readdirSync(src, { recursive: true })) {
      if (!path.endsWith(".css")) continue;
      const destination = join(temporary, relative(src, join(src, path)));
      mkdirSync(dirname(destination), { recursive: true });
      cpSync(join(src, path), destination);
    }

    rmSync(output, { recursive: true, force: true });
    renameSync(temporary, output);
    console.log("@kyoungah/ui built.");
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

const watching = process.argv.includes("--watch");
try { build(); }
catch (error) {
  console.error(error);
  if (!watching) process.exit(1);
}

if (watching) {
  let timer;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try { build(); } catch (error) { console.error(error); }
    }, 100);
  };
  const watched = [
    watch(src, { recursive: true }, schedule),
    ...["tsconfig.json", "global.d.ts"].filter((path) => existsSync(join(root, path)))
      .map((path) => watch(join(root, path), schedule)),
  ];
  process.on("SIGINT", () => {
    clearTimeout(timer);
    watched.forEach((watcher) => watcher.close());
    process.exit(0);
  });
  console.log("Watching UI source and CSS…");
}
