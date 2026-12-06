import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One bold, checkable 2027 call: AI's hunger for power turns it into
// both Bitcoin mining's rival and one of Bitcoin's largest holders.
const deadline = "By Dec 2027";
const actor = "AI firms";
const mechanism = "will cannibalize Bitcoin mining for power";
const hashrateCall = "hashrate 20% below January";
const holdingCall = "yet they hold 500,000 Bitcoin";

const entry = `${deadline}, ${actor} ${mechanism}: ${hashrateCall}, ${holdingCall}.`;

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} is outside 1-180 characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
for (const required of ["Bitcoin", "AI", "2027"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry must name ${required}`);
  }
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
