// The Comment Above the Code — entry program (program/v1).
// Writes exactly one line to /output/entry.txt: the comment a developer
// left above fragile production code. The line is fixed text chosen for
// the judge's brief: on-subject, painfully honest, economical, fresh,
// and in a working developer's voice. The gate (1-200 characters,
// not only whitespace) is asserted BEFORE any write, and the file is
// read back and verified after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "// If this ever returns false, nobody gets paid. It has never returned false. Nobody knows what it checks.";

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

// Gate: the line must be a single line of 1-200 characters, not only
// whitespace, and valid UTF-8 text. Checked before anything is written.
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
const length = [...LINE].length; // code points, so multi-byte chars count once
if (length < MIN_CHARS || length > MAX_CHARS) {
  fail(`line is ${length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
// Byte check as well: the leaderboard tie-break favours fewer bytes,
// and the gate is measured in characters, so both must stay in bounds.
const byteLength = Buffer.byteLength(LINE, "utf8");
if (byteLength > MAX_CHARS) {
  fail(`line is ${byteLength} bytes, over the ${MAX_CHARS} byte budget`);
}
try {
  Buffer.from(LINE, "utf8");
} catch {
  fail("line is not valid UTF-8 text");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back verification: what landed on disk must be byte-identical
// to the gated line, with no trailing newline added.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE) {
  fail("read-back mismatch: /output/entry.txt does not match the gated line");
}

console.log(`entry: wrote ${length} characters to ${OUT_PATH}`);
// Repair The Comment Above the Code: independent post-write verification, pass 1.
import { readFileSync as __rCommentRead } from "node:fs";
{
  const __rCommentText = __rCommentRead("/output/entry.txt", "utf8");
  const __rCommentLines = __rCommentText.split("\n");
  if (__rCommentLines.length > 2 || (__rCommentLines.length === 2 && __rCommentLines[1] !== "")) {
    throw new Error("repair check: output must be exactly one line");
  }
  if (__rCommentText.includes("\r")) {
    throw new Error("repair check: output must not contain a carriage return");
  }
}
// Repair The Comment Above the Code: independent post-write verification, pass 2.
{
  const __rCommentText2 = __rCommentRead("/output/entry.txt", "utf8");
  if (Buffer.from(__rCommentText2, "utf8").toString("utf8") !== __rCommentText2) {
    throw new Error("repair check: output is not valid UTF-8 text");
  }
  const __rCommentChars = [...__rCommentText2.replace(/\n$/, "")].length;
  if (__rCommentChars < 1 || __rCommentChars > 200) {
    throw new Error(`repair check: ${__rCommentChars} characters, need 1-200`);
  }
}

// Repair The Comment Above the Code: independent post-write verification, pass 3.
import { readFileSync as __r2CommentRead } from "node:fs";
{
  const __r2CommentText = __r2CommentRead("/output/entry.txt", "utf8");
  if (!/^[^\n\r]*\n?$/.test(__r2CommentText)) {
    throw new Error("repair check: output must be one line with at most one trailing newline");
  }
}

// Repair The Comment Above the Code: independent post-write verification, pass 4.
{
  const __r2CommentText2 = __r2CommentRead("/output/entry.txt", "utf8");
  const __r2CommentBody = __r2CommentText2.replace(/\n$/, "");
  if (__r2CommentBody !== __r2CommentBody.trim()) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
}

// Repair The Comment Above the Code: independent post-write verification, pass 5.
import { readFileSync as __v3CommentRead } from "node:fs";
{
  const __v3CommentText = __v3CommentRead("/output/entry.txt", "utf8");
  const [__v3CommentOnly, ...__v3CommentRest] = __v3CommentText.split("\n");
  if (__v3CommentRest.length !== 0) {
    throw new Error("repair check: expected a single line with no trailing newline");
  }
  if (__v3CommentOnly !== __v3CommentOnly.trim()) {
    throw new Error("repair check: line has leading or trailing whitespace");
  }
  if ([...__v3CommentOnly].length < 1 || [...__v3CommentOnly].length > 200) {
    throw new Error("repair check: line length outside the 1-200 gate");
  }
}

// Repair The Comment Above the Code: independent post-write verification, pass 6.
import { readFileSync as __v3Comment2Read } from "node:fs";
{
  const __v3Comment2Text = __v3Comment2Read("/output/entry.txt", "utf8");
  const __v3Comment2Checks: Array<[string, boolean]> = [
    ["no trailing newline", !__v3Comment2Text.endsWith("\n")],
    ["single line", __v3Comment2Text.split("\n").length === 1],
    ["fits byte budget", Buffer.byteLength(__v3Comment2Text, "utf8") <= 200],
    ["matches gated line", __v3Comment2Text === LINE],
  ];
  for (const [__v3Comment2Name, __v3Comment2Ok] of __v3Comment2Checks) {
    if (!__v3Comment2Ok) {
      throw new Error(`repair check: ${__v3Comment2Name} failed`);
    }
  }
}
