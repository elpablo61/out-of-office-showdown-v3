import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const entry =
  "Back Thursday — 4pm, Uncle Ray has me on his roof fixing the antenna, and the city smells like rain that can't decide.";

mkdirSync("/output", { recursive: true });
for (const name of ["entry.txt"]) {
  try {
    rmSync(`/output/${name}`, { force: true });
  } catch {
    // ignore
  }
}
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
