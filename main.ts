// "FBI Surveillance Van" — one brutal line roasting my own Wi-Fi.
//
// My network is named like a federal stakeout and performs like one
// too: it watches me suffer. The second I stand up it drops, it spins a
// buffering wheel 47 times a day, it shows full bars while delivering
// nothing, and it still has the nerve to call itself 5G. One grievance,
// one name, one number, one twisted closer — first person, as the sufferer,
// and every word aimed at the Wi-Fi itself, not at anything else.
//
// The program writes exactly that one line to /output/entry.txt, every run,
// with no trailing newline and no network or file reads outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "/output/entry.txt";

// 143 characters: inside the competition's 1-180 gate, in the 120-170
// target band for this crowded board.
const LINE =
  "My Wi-Fi, 'FBI Surveillance Van', drops the second I stand up — " +
  "47 buffering wheels a day, full bars, zero shame, " +
  "and it still calls itself 5G.";

// The gate is a hard cap: refuse to write anything outside 1-180 chars.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(
    `entry is ${LINE.length} characters, must be between 1 and 180`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");
