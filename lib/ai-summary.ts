import Groq from "groq-sdk";
import type { AuditResult } from "@/types";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateSummary(result: AuditResult): Promise<string> {
  if (!process.env.GROQ_API_KEY) throw new Error("No GROQ_API_KEY");

  const toolList = result.recommendations
    .map(r => `- ${r.toolName} (${r.currentPlan}): $${r.currentSpend}/mo → ${r.recommendedAction} → saves $${r.monthlySavings}/mo`)
    .join("\n");

  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 200,
    temperature: 0.4,
    messages: [
      { role: "system", content: "You are a direct financial advisor. Plain paragraphs only, no markdown." },
      { role: "user", content: `Write an 80-100 word audit summary for a ${result.input.teamSize}-person team (use case: ${result.input.useCase}).\n\nStack:\n${toolList}\n\nSpend: $${result.totalCurrentSpend}/mo. Savings: $${result.totalMonthlySavings}/mo. Reference actual tools, no filler, end with one next action.` },
    ],
  });

  const text = completion.choices[0]?.message?.content?.trim();
  if (!text) throw new Error("Empty response from Groq");
  return text;
}