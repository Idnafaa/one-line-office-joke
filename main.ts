// One-Line Office Joke Laugh-Off — writes a single office-life joke to /output/entry.txt.
// The gate accepts UTF-8 text of 1 to 200 characters on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: presence-status theatre. Set once, never questioned — the twist is
// that even the supposed fellow attendees of the eternal meeting stay silent.
const JOKE =
  "Three years ago I set my status to 'in a meeting' and never took it off; nobody has questioned it since — not even the people I'm supposedly in there with.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars`);
