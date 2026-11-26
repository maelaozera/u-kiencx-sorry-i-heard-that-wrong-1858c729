import { mkdirSync, writeFileSync } from "node:fs";

// Segmen-segmen berlabel yang dirakit menjadi satu baris entry.
// Tiap segmen membawa label perannya agar perakitannya mudah dilacak.
type Segment = { label: string; text: string };

const SEGMENTS: Segment[] = [
  { label: "apology", text: "Sorry — I heard" },
  { label: "misheard", text: "'play jazz' as 'play judge.'" },
  { label: "consequence", text: "I have now sentenced your playlist" },
  { label: "punchline", text: "to life without parole." },
];

// Menggabungkan teks segmen-segmen berlabel dengan satu spasi.
function joinSegments(segments: Segment[]): string {
  return segments.map((segment) => segment.text).join(" ");
}

// Merakit baris entry dari segmen-segmen berlabel di atas.
function buildEntry(): string {
  return joinSegments(SEGMENTS);
}

function checkNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is empty or whitespace only");
  }
}

function checkSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function checkLength(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry is ${line.length} characters, must be 1-140 characters`,
    );
  }
}

// Memvalidasi baris entry terhadap gate RULES:
// satu baris, 1-140 karakter, bukan hanya whitespace.
function validateLine(line: string): void {
  checkNotBlank(line);
  checkSingleLine(line);
  checkLength(line);
}

const entry = buildEntry();
validateLine(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
