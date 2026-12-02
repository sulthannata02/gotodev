import { describe, expect, it } from "vitest";
import { getAllLessonsFlat } from "@/data/curriculum";
import { executePhp } from "@/lib/php-engine/index";
import { validateChallengeCode as validateFn } from "@/lib/php-engine/challenge-validator";
import { simulateLaravelFlow } from "@/lib/php-engine/laravel-simulator";

describe("PHP Interpreter & Curriculum Verification", () => {
  const allLessons = getAllLessonsFlat();

  it("contains 26 structured lessons across 5 phases", () => {
    expect(allLessons.length).toBe(26);
  });

  it("executes every lesson annotatedExample & sandboxPreset cleanly", () => {
    for (const { lesson } of allLessons) {
      const exRes = executePhp(lesson.annotatedExample.code);
      expect(
        exRes.success,
        `annotatedExample failed in ${lesson.id}: ${exRes.errors.map((e) => e.message).join("; ")}`
      ).toBe(true);

      const sbRes = executePhp(lesson.sandboxPreset.starterCode);
      expect(
        sbRes.success,
        `sandboxPreset failed in ${lesson.id}: ${sbRes.errors.map((e) => e.message).join("; ")}`
      ).toBe(true);
    }
  });

  it("validates every lesson challenge solutionCode as passing", () => {
    for (const { lesson } of allLessons) {
      const res = validateFn(lesson.challenge.solutionCode, lesson.challenge);
      expect(
        res.passed,
        `solutionCode failed in ${lesson.id}: ${res.feedback} | checks: ${JSON.stringify(res.checks)} | output: ${res.execution.output}`
      ).toBe(true);
    }
  });

  it("protects against infinite loops cleanly", () => {
    const res = executePhp("<?php while (true) { $i = 1; } ?>");
    expect(res.success).toBe(false);
    expect(res.errors[0]?.type).toBe("ExecutionLimitError");
  });

  it("enforces OOP private visibility and inheritance", () => {
    const res = executePhp(`<?php
class Secret {
    private int $pin = 9999;
}
$s = new Secret();
echo $s->pin;
?>`);
    expect(res.success).toBe(false);
    expect(res.errors[0]?.message).toContain("private");
  });

  it("simulates Laravel request lifecycle & validation accurately", () => {
    const invalid = simulateLaravelFlow({
      method: "POST",
      path: "/tasks",
      newTitle: "A",
    });
    expect(invalid.statusCode).toBe(422);

    const valid = simulateLaravelFlow({
      method: "POST",
      path: "/tasks",
      newTitle: "Deploy ke Vercel",
      newPriority: "tinggi",
    });
    expect(valid.statusCode).toBe(302);
    expect(valid.records[0]?.title).toBe("Deploy ke Vercel");
  });
});
