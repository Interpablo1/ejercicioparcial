// tests/validation.test.ts
import { validateUsername, validatePassword, validateAge } from "../src/validation";

describe("Validation Tests", () => {
  test("Username - equivalence classes", () => {
    expect(validateUsername("abc")).toBe(true);
    expect(validateUsername("username12")).toBe(true);
    expect(validateUsername("ab")).toBe(false);
    expect(validateUsername("a".repeat(13))).toBe(false);
    expect(validateUsername(12345 as any)).toBe(false);
  });

  test("Password - BVA", () => {
    expect(validatePassword("p".repeat(7))).toBe(false);
    expect(validatePassword("p".repeat(8))).toBe(true);
    expect(validatePassword("p".repeat(9))).toBe(true);
    expect(validatePassword("p".repeat(15))).toBe(true);
    expect(validatePassword("p".repeat(16))).toBe(true);
    expect(validatePassword("p".repeat(17))).toBe(false);
  });

  test("Age - equivalence & BVA", () => {
    expect(validateAge(17)).toBe(false);
    expect(validateAge(18)).toBe(true);
    expect(validateAge(19)).toBe(true);
    expect(validateAge(98)).toBe(true);
    expect(validateAge(99)).toBe(true);
    expect(validateAge(100)).toBe(false);
    expect(validateAge("notanumber")).toBe(false);
    expect(validateAge("25")).toBe(true);
  });
});
