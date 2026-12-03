// Seven-Day Desk-Break Plan — seven desk routines, five minutes or less,
// no equipment. Written to /output/entry.txt (gate: UTF-8, 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const plan = `7-Day Desk-Break Plan — 5 minutes a day, no equipment. Do each routine at your desk; move gently, breathe normally, stop if anything hurts.

Day 1 — 10:00 Neck & shoulders: slow neck rolls, 5 each way; shoulder rolls 10 back; chin tucks, hold 5 sec x5.
Day 2 — 11:00 Eyes & posture: 20-20-20 — look 20 ft away for 20 sec x3; blink slowly 10x; sit tall, shoulders down, hold 30 sec.
Day 3 — 14:00 Back: seated twist, hold 15 sec each side x2; seated cat-cow, 8 slow reps; stand, reach arms up 10 sec.
Day 4 — 10:30 Chest & wrists: clasp hands behind back, lift gently 10 sec x3; wrist circles 10 each way; finger spreads x10.
Day 5 — 15:00 Hips & legs: seated march 30 sec; ankle circles 10 each way; stand, slow calf raises x10.
Day 6 — 11:30 Breathing reset: sit tall, inhale 4 sec, exhale 6 sec x6; shoulder shrugs x10; neck side stretch, hold 15 sec each side.
Day 7 — 16:00 Full reset: repeat your favourite move from Days 1-6, 20 sec each; finish with 6 slow breaths, in 4 sec, out 6 sec.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(`Wrote /output/entry.txt (${plan.length} chars)`);
