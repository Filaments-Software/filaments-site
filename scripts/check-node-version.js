// Node 27 makes `req.headers` a null-prototype object (no `hasOwnProperty`).
// Next.js 16.3.x still calls `headers.hasOwnProperty()` internally in dev, so
// every page 500s. `engines` already excludes Node 27, but npm does not enforce
// it for `npm run dev`; fail early with a readable message instead.

const MIN_MAJOR = 22;
const MAX_MAJOR_EXCLUSIVE = 27;

const major = Number.parseInt(process.versions.node.split(".")[0] ?? "", 10);

if (major < MIN_MAJOR || major >= MAX_MAJOR_EXCLUSIVE) {
  console.error(
    [
      `Node ${process.version} is not supported by this project (requires Node ${MIN_MAJOR}-${MAX_MAJOR_EXCLUSIVE - 1}).`,
      `Node ${MAX_MAJOR_EXCLUSIVE}+ request headers have a null prototype, which breaks Next.js dev rendering.`,
      "Run `nvm use` in the project directory (see .nvmrc) and restart `npm run dev`.",
    ].join("\n"),
  );
  process.exit(1);
}
