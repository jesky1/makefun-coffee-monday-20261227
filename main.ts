import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Candidates weighed against the judge brief (the machine's own voice:
// beans, steam, pressure; fresh twist; tight wording); the nine-bars
// line won, at 104 of 160 characters:
//  - "Sorry, every bean in here read the weekend rota and assumed someone
//     else was on Monday."
//  - "Pardon me: I spent Sunday as a very expensive kettle, and my beans
//     haven't forgiven the demotion."
//  - "Forgive the slow drip: nine bars of pressure in here, and your Monday
//     face is still the first thing to crack."
const line =
  "I'm not slow; I'm extracting Monday at nine bars, and so far your face is the only thing that's cracked.";

if (line.length > 160 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 160 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
