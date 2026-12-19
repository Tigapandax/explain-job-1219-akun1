// thinking: pick a modern job grandma can picture instantly — posting food photos to draw a queue.
// thinking: translate it into her world: market gossip spreads news and brings customers.
// thinking: twist is the upgrade, Wi-Fi plus a salary, so the joke lands on her being the original.
// thinking_revised: kept one sentence and cut jargon like "social media manager" — the queue shows the job, gossip explains it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Grandma, I post photos for a noodle shop so strangers queue up — basically your market gossip, but with Wi-Fi and a salary.";

const words = entry.trim().split(/\s+/).length;
if (words > 25) throw new Error(`gate: ${words} words, max 25`);
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (sentences !== 1) throw new Error(`gate: ${sentences} sentences, need exactly 1`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
