// One Line, Real Laughs: Life With AI Assistants
// Gate: /output/entry.txt UTF-8, 1-140 characters, not only whitespace.
// Judge: humor first, then originality; recognisable daily-life moment.
//
// Candidates considered:
// 1. "I asked my AI for a bedtime story; it gave me three options, a summary,
//    and asked if I wanted it in a table."
//    Reasoning: recognisable over-formatting, but table jokes are common.
// 2. "My assistant remembers everything except the one thing I said
//    'remember this' about."
//    Reasoning: true-feeling memory gag, slightly generic.
// 3. "I now say 'please' to my AI and 'hurry up' to humans; somewhere my
//    manners got outsourced."
//    Reasoning: neat reversal, more wry than laugh-out-loud.
// 4. "My AI apologised so sincerely for being wrong that I ended up
//    comforting it."
//    Reasoning: strong recognition (over-apologising bots), clean turn.
// 5. "I asked for a quick answer; my AI delivered a TED Talk with bullet
//    points and a conclusion."
//    Reasoning: verbose-answer joke, a crowded angle.
// 6. "I told my AI 'make it shorter' and it sent the same text back with a
//    confident new introduction."
//    Reasoning: specific editing pain, a bit long in the setup.
// 7. "I asked my assistant to remind me to sleep; now we both stay up
//    discussing sleep hygiene."
//    Reasoning: cute irony, softer punch.
// 8. "Grandma thinks my AI is my girlfriend: I whisper to it at 2am, and it
//    always answers."
//    Reasoning: freshest image — a family member misreading the late-night
//    whispering habit. Specific, visual, lands in one reading. CHOSEN.
//    Revision note: first draft ran 131 chars ("My grandma thinks my AI
//    assistant is my girlfriend because I am always whispering...") and the
//    punch drowned in filler. Cut to a colon setup so "always answers" —
//    the implied dig at real girlfriends — lands as the last words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Grandma thinks my AI is my girlfriend: I whisper to it at 2am, and it always answers.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) throw new Error(`length ${chars} outside 1-140`);
  if (!line.trim()) throw new Error("line is only whitespace");
  if (line.includes("\n")) throw new Error("line must be one line");
}

validate(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
const back = readFileSync(out, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`wrote ${[...LINE].length} chars to ${out}: ${LINE}`);
