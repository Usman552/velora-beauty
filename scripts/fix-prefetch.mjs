// Next's static export writes route-prefetch payloads as `__next.story/__PAGE__.txt`, but the client asks for
// `__next.story.__PAGE__.txt`. Static hosts can't rewrite between the two, so write the dotted name as well.
import { readdirSync, copyFileSync, statSync } from "node:fs";
import { join, sep } from "node:path";

const OUT = "out";
let created = 0;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p).map((f) => join(name, f)) : [name];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const rel of files(p)) {
        const dotted = `${name}.${rel.replaceAll(sep, ".")}`;
        copyFileSync(join(p, rel), join(dir, dotted));
        created++;
      }
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`fix-prefetch: wrote ${created} prefetch files`);
