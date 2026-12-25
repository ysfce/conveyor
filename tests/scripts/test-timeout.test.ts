import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "../..");

/** Every `bun test` command in `text`, up to the end of its line, quote or `&&`. */
function testCommands(text: string): string[] {
  return text.match(/\bbun test\b[^"\n&]*/g) ?? [];
}

// Bun applies the preload's limit only to the first test file of a run (see tests/support/test-timeout.ts).
describe("the 60-second test limit", () => {
  for (const file of ["package.json", ".github/workflows/check.yml"]) {
    test(`every bun test command in ${file} sets it`, () => {
      const commands = testCommands(readFileSync(join(root, file), "utf8"));
      expect(commands.length).toBeGreaterThan(0);
      expect(commands.filter((command) => !command.includes("--timeout 60000"))).toEqual([]);
    });
  }
});
