// Funniest Late Excuse — one absurd sentence, written to /output/entry.txt.
//
// The joke: a mundane commute is replaced by a goose mugging, a pond
// hostage negotiation, and a sandwich ransom — then lands on "dignity"
// as the final price. One sentence, spoken rhythm, no stock excuse.
import * as fs from "node:fs";
import * as path from "node:path";

const settings = {
  outDir: "/output",
  fileName: "entry.txt",
  maxChars: 199,
};

const excuse =
  "Sorry I'm late — a goose mugged me for my laptop, flew it to the pond, and only gave it back after I traded half my sandwich and my dignity.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > settings.maxChars) {
    throw new Error(
      `entry is ${text.length} characters, over the ${settings.maxChars} cap`,
    );
  }
  if (!/\blate\b/i.test(text)) throw new Error("entry must read as a late excuse");
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function emit(): void {
  validate(excuse);
  if (!fs.existsSync(settings.outDir)) {
    fs.mkdirSync(settings.outDir, { recursive: true });
  }
  const target = path.join(settings.outDir, settings.fileName);
  fs.writeFileSync(target, excuse + "\n", "utf8");
}

emit();
