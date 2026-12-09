import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const entry =
  "Back Thursday — 4pm, Uncle Ray has me on his roof holding the antenna steady, and the city smells like undecided rain.";

mkdirSync("/output", { recursive: true });
for (const name of ["entry.txt"]) {
  try {
    rmSync(`/output/${name}`, { force: true });
  } catch {
    // ignore
  }
}
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
