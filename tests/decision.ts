// tests/decision.test.ts
import { decideLoan } from "../src/decision";

describe("Decision Table Tests", () => {
  test("Approve - high score and income", () => {
    expect(decideLoan(720, 4000, false)).toBe("APPROVE");
  });

  test("Approve - with collateral", () => {
    expect(decideLoan(660, 2500, true)).toBe("APPROVE");
  });

  test("Refer - borderline score", () => {
    expect(decideLoan(620, 1800, false)).toBe("REFER");
  });

  test("Deny - very low score", () => {
    expect(decideLoan(550, 5000, true)).toBe("DENY");
  });

  test("Default Deny (example)", () => {
    expect(decideLoan(645, 1500, false)).toBe("REFER");
  });
});
