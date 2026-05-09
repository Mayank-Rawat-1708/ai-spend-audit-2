import { runAudit } from "../lib/audit-engine";
import type { AuditInput } from "../types";

// ---------------------------------------------------------------------------
// Test Suite: Audit Engine
// ---------------------------------------------------------------------------

describe("Audit Engine — Cursor", () => {
  test("Cursor Business with 2 seats recommends downgrade to Pro", () => {
    const input: AuditInput = {
      tools: [{ toolId: "cursor", plan: "Business", monthlySpend: 80, seats: 2 }],
      teamSize: 2,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.recommendedPlan).toBe("Pro");
    expect(rec.monthlySavings).toBe(40); // 80 - (2*20)
    expect(rec.annualSavings).toBe(480);
    expect(rec.severity).toBe("medium");
  });

  test("Cursor Pro with 3 seats is already optimal", () => {
    const input: AuditInput = {
      tools: [{ toolId: "cursor", plan: "Pro", monthlySpend: 60, seats: 3 }],
      teamSize: 3,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("keep");
    expect(rec.monthlySavings).toBe(0);
    expect(rec.severity).toBe("optimal");
  });

  test("Cursor Enterprise with 5 seats recommends downgrade to Business", () => {
    const input: AuditInput = {
      tools: [{ toolId: "cursor", plan: "Enterprise", monthlySpend: 500, seats: 5 }],
      teamSize: 5,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.monthlySavings).toBeGreaterThan(0);
    expect(rec.severity).toBe("high");
  });
});

describe("Audit Engine — GitHub Copilot", () => {
  test("Copilot Enterprise with 5 seats recommends downgrade to Business", () => {
    const input: AuditInput = {
      tools: [{ toolId: "github_copilot", plan: "Enterprise", monthlySpend: 195, seats: 5 }],
      teamSize: 5,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.recommendedPlan).toBe("Business");
    expect(rec.monthlySavings).toBe(100); // 195 - (5*19)
  });

  test("Copilot for non-coding use case recommends switch", () => {
    const input: AuditInput = {
      tools: [{ toolId: "github_copilot", plan: "Business", monthlySpend: 95, seats: 5 }],
      teamSize: 5,
      useCase: "writing",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("switch");
    expect(rec.severity).toBe("medium");
  });
});

describe("Audit Engine — Claude", () => {
  test("Claude Team with 3 seats recommends downgrade to Pro (below minimum)", () => {
    const input: AuditInput = {
      tools: [{ toolId: "claude", plan: "Team", monthlySpend: 90, seats: 3 }],
      teamSize: 3,
      useCase: "mixed",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.monthlySavings).toBe(30); // 90 - (3*20)
  });

  test("Claude Pro with 1 seat is optimal", () => {
    const input: AuditInput = {
      tools: [{ toolId: "claude", plan: "Pro", monthlySpend: 20, seats: 1 }],
      teamSize: 1,
      useCase: "writing",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("keep");
    expect(rec.severity).toBe("optimal");
  });
});

describe("Audit Engine — ChatGPT", () => {
  test("ChatGPT Team with 2 seats recommends downgrade to Plus", () => {
    const input: AuditInput = {
      tools: [{ toolId: "chatgpt", plan: "Team", monthlySpend: 60, seats: 2 }],
      teamSize: 2,
      useCase: "writing",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.monthlySavings).toBe(20); // 60 - (2*20)
    expect(rec.annualSavings).toBe(240);
  });

  test("ChatGPT Enterprise with 8 seats recommends downgrade to Team", () => {
    const input: AuditInput = {
      tools: [{ toolId: "chatgpt", plan: "Enterprise", monthlySpend: 480, seats: 8 }],
      teamSize: 8,
      useCase: "mixed",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.severity).toBe("high");
  });
});

describe("Audit Engine — OpenAI API", () => {
  test("High OpenAI API spend recommends model optimization", () => {
    const input: AuditInput = {
      tools: [{ toolId: "openai_api", plan: "Pay-as-you-go", monthlySpend: 500, seats: 1 }],
      teamSize: 5,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("optimize");
    expect(rec.monthlySavings).toBeGreaterThan(0);
    expect(rec.severity).toBe("high");
  });

  test("Low OpenAI API spend is kept as-is", () => {
    const input: AuditInput = {
      tools: [{ toolId: "openai_api", plan: "Pay-as-you-go", monthlySpend: 50, seats: 1 }],
      teamSize: 2,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("keep");
  });
});

describe("Audit Engine — Overlap Detection", () => {
  test("Paying for Cursor + Copilot flags the expensive one for cancellation", () => {
    const input: AuditInput = {
      tools: [
        { toolId: "cursor", plan: "Pro", monthlySpend: 100, seats: 5 },
        { toolId: "github_copilot", plan: "Business", monthlySpend: 95, seats: 5 },
      ],
      teamSize: 5,
      useCase: "coding",
    };
    const result = runAudit(input);
    const cancelRec = result.recommendations.find(r => r.recommendedAction === "cancel");
    expect(cancelRec).toBeDefined();
    expect(cancelRec!.monthlySavings).toBeGreaterThan(0);
    expect(cancelRec!.severity).toBe("high");
  });

  test("Three overlapping coding tools flags the most expensive", () => {
    const input: AuditInput = {
      tools: [
        { toolId: "cursor", plan: "Business", monthlySpend: 200, seats: 5 },
        { toolId: "github_copilot", plan: "Business", monthlySpend: 95, seats: 5 },
        { toolId: "windsurf", plan: "Pro", monthlySpend: 75, seats: 5 },
      ],
      teamSize: 5,
      useCase: "coding",
    };
    const result = runAudit(input);
    const cancelRec = result.recommendations.find(r => r.recommendedAction === "cancel");
    expect(cancelRec).toBeDefined();
    // Cursor Business is most expensive → should be flagged
    expect(cancelRec!.toolId).toBe("cursor");
  });
});

describe("Audit Engine — Totals", () => {
  test("Total savings is sum of individual savings", () => {
    const input: AuditInput = {
      tools: [
        { toolId: "cursor", plan: "Business", monthlySpend: 80, seats: 2 },
        { toolId: "chatgpt", plan: "Team", monthlySpend: 60, seats: 2 },
      ],
      teamSize: 2,
      useCase: "mixed",
    };
    const result = runAudit(input);
    const sumOfSavings = result.recommendations.reduce((s, r) => s + r.monthlySavings, 0);
    expect(result.totalMonthlySavings).toBe(sumOfSavings);
    expect(result.totalAnnualSavings).toBe(result.totalMonthlySavings * 12);
  });

  test("Optimal stack returns isOptimal = true", () => {
    const input: AuditInput = {
      tools: [
        { toolId: "cursor", plan: "Pro", monthlySpend: 60, seats: 3 },
        { toolId: "claude", plan: "Pro", monthlySpend: 60, seats: 3 },
      ],
      teamSize: 3,
      useCase: "coding",
    };
    const result = runAudit(input);
    expect(result.isOptimal).toBe(true);
    expect(result.totalMonthlySavings).toBe(0);
  });

  test("Result has unique ID and valid createdAt", () => {
    const input: AuditInput = {
      tools: [{ toolId: "cursor", plan: "Pro", monthlySpend: 20, seats: 1 }],
      teamSize: 1,
      useCase: "coding",
    };
    const result = runAudit(input);
    expect(result.id).toBeDefined();
    expect(result.id.length).toBeGreaterThan(0);
    expect(new Date(result.createdAt).getTime()).not.toBeNaN();
  });
});

describe("Audit Engine — Windsurf", () => {
  test("Windsurf Teams with 1 seat recommends downgrade to Pro", () => {
    const input: AuditInput = {
      tools: [{ toolId: "windsurf", plan: "Teams", monthlySpend: 35, seats: 1 }],
      teamSize: 1,
      useCase: "coding",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("downgrade");
    expect(rec.monthlySavings).toBe(20); // 35 - 15
  });
});

describe("Audit Engine — Gemini", () => {
  test("Gemini Advanced for non-storage use case recommends switch to Claude", () => {
    const input: AuditInput = {
      tools: [{ toolId: "gemini", plan: "Advanced", monthlySpend: 60, seats: 3 }],
      teamSize: 3,
      useCase: "writing",
    };
    const result = runAudit(input);
    const rec = result.recommendations[0]!;
    expect(rec.recommendedAction).toBe("switch");
    expect(rec.recommendedTool).toContain("Claude");
  });
});
