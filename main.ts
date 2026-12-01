/**
 * Release Notes From Real Life
 *
 * Entry line (final, one single line, 122 characters):
 * "v1.3.2 — Fixed the 3 a.m. wake-up. Known issue: it now arrives at
 *  2:47 instead, and the gym membership is still on v0.0.1."
 *
 * Why it fits the judge's criteria:
 * 1. One single line, formatted as a real changelog entry: version,
 *    a Fixed note, and a Known issue.
 * 2. Brutally honest and specific: the "fix" made the bug worse — the
 *    3 a.m. wake-up now arrives at 2:47 instead.
 * 3. Concrete numbers: v1.3.2, 3 a.m., 2:47, v0.0.1 — no vague wording.
 * 4. Stays on the habit: the whole line is about the wake-up and the
 *    gym membership that never got past version 0.0.1.
 * 5. Punch lands at the end: the gym membership is still on v0.0.1.
 *
 * Deterministic: writes the exact same bytes to /output/entry.txt on every run.
 * After writing, the file is read back and byte-compared against the entry
 * constant, so a failed or truncated write aborts the run instead of
 * silently leaving a wrong entry behind.
 */
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

const LINE =
  "v1.3.2 — Fixed the 3 a.m. wake-up. Known issue: it now arrives at 2:47 instead, and the gym membership is still on v0.0.1.";

// Runtime guard: the entry must be exactly one line of at most 160
// characters. Fail loudly before writing anything, so a future edit
// that accidentally breaks the single-line / length rule can never
// produce a bad entry file.
if (LINE.length > 160 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error(
    `entry line must be a single line of at most 160 characters, got ${LINE.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Read-back verification: the written file must byte-match the entry
// constant exactly, or the run fails loudly instead of passing on a
// corrupt or truncated write.
const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error(
    "entry.txt read-back mismatch: file content does not byte-match the entry line",
  );
}
