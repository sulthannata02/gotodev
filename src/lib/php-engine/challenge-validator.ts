import { executePhp } from "./evaluator";
import type { ExecutionContextInput, PhpExecutionResult } from "./types";
import type { CodingChallenge } from "@/types/curriculum";

export interface ChallengeValidationResult {
  passed: boolean;
  execution: PhpExecutionResult;
  checks: { label: string; ok: boolean }[];
  feedback: string;
}

export function validateChallengeCode(
  code: string,
  challenge: CodingChallenge,
  contextInput?: ExecutionContextInput
): ChallengeValidationResult {
  const execution = executePhp(code, contextInput);
  const checks: { label: string; ok: boolean }[] = [];

  checks.push({
    label: "Kode dieksekusi tanpa error PHP",
    ok: execution.success && execution.errors.length === 0,
  });

  if (challenge.requiredCodePatterns) {
    for (const rule of challenge.requiredCodePatterns) {
      const re = new RegExp(rule.pattern, "i");
      checks.push({
        label: rule.label,
        ok: re.test(code),
      });
    }
  }

  if (challenge.forbiddenCodePatterns) {
    for (const rule of challenge.forbiddenCodePatterns) {
      const re = new RegExp(rule.pattern, "i");
      checks.push({
        label: rule.label,
        ok: !re.test(code),
      });
    }
  }

  const normalizedOutput = execution.output.trim().replace(/\r\n/g, "\n");

  if (challenge.validationMode === "output-exact" && challenge.expectedOutput !== undefined) {
    const expected = challenge.expectedOutput.trim().replace(/\r\n/g, "\n");
    checks.push({
      label: `Output persis: "${expected}"`,
      ok: normalizedOutput === expected,
    });
  } else if (challenge.requiredOutputs && challenge.requiredOutputs.length > 0) {
    for (const expectedPart of challenge.requiredOutputs) {
      checks.push({
        label: `Output menampilkan "${expectedPart}"`,
        ok: normalizedOutput.toLowerCase().includes(expectedPart.toLowerCase()),
      });
    }
  }

  const passed = checks.every((c) => c.ok);
  const feedback = passed
    ? "Mantap! Semua syarat tantangan terpenuhi dan logika kode kamu berjalan benar."
    : !execution.success
      ? `Masih ada error pada kode: ${execution.errors[0]?.message ?? "Periksa sintaks PHP"}`
      : "Kode sudah berjalan, tetapi belum semua syarat tantangan terpenuhi. Cek daftar verifikasi di bawah.";

  return {
    passed,
    execution,
    checks,
    feedback,
  };
}
