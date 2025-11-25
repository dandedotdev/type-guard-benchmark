import is from "@sindresorhus/is";
import { Bench } from "tinybench";
import typia from "typia";
import { z } from "zod";

// 1. hand-written
function isStringArrayHand(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((x) => typeof x === "string");
}

// 2. @sindresorhus/is
function isStringArrayIs(value: unknown): value is string[] {
  return is.array(value, is.string);
}

// 3. zod
const zStringArray = z.array(z.string());
function isStringArrayZod(value: unknown): value is string[] {
  return zStringArray.safeParse(value).success;
}

// 4. typia
const isStringArrayTypia = typia.createIs<string[]>();

const lengths = [1, 10, 100, 1000, 10000, 100000];

(async () => {
  for (const length of lengths) {
    const data = Array.from({ length }, () => "benchmark");

    const bench = new Bench();

    bench
      .add("Hand-written type guard", () => {
        isStringArrayHand(data);
      })
      .add("@sindresorhus/is", () => {
        isStringArrayIs(data);
      })
      .add("Typia", () => {
        isStringArrayTypia(data);
      })
      .add("Zod", () => {
        isStringArrayZod(data);
      });

    await bench.run();

    console.log(`\n# ===== Length: ${length} ===== #`);
    console.table(bench.table());
  }
})();
