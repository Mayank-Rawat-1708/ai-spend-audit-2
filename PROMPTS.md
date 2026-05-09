# Prompts

## AI Summary Generation

Used in `lib/ai-summary.ts` for the personalized audit summary paragraph.

### Final prompt

```
You are a concise financial advisor specializing in AI infrastructure costs. Write a 80-100 word personalized audit summary for a team of {teamSize} people whose primary use case is {useCase}.

Current AI tool stack:
{toolList — one line per tool: name, plan, current spend, recommended action, savings}

Total current spend: ${totalCurrentSpend}/month
Total potential savings: ${totalMonthlySavings}/month (${totalAnnualSavings}/year)

Write a direct, specific, non-generic summary. Reference actual tools and savings figures. Avoid filler phrases like "looking at your stack" or "great news". Be honest — if they're already optimized, say so clearly. End with one concrete next action.

Respond with only the summary paragraph, no labels or headers.
```

### Why I wrote it this way

The key constraints were:
1. **Reference actual tools and numbers** — prevents generic AI output like "you're spending more than you need to." The instruction forces the model to use the specific tool names and dollar amounts.
2. **Banned filler phrases** — "looking at your stack" and "great news" are the two most common LLM-generated phrases in this context. Banning them explicitly eliminates them.
3. **Honest about optimal stacks** — a financial advisor who always finds savings isn't trustworthy. The prompt instructs honesty when no savings exist.
4. **One concrete next action** — ends the summary with something actionable, not just descriptive.

### What I tried that didn't work

**First attempt:** Used a simpler prompt: "Summarize this AI spend audit in 2-3 sentences." The output was too generic — it would say things like "Your team of 5 could reduce AI spend by optimizing tool selection." Not useful.

**Second attempt:** Added "Be specific" as an instruction. Better, but the model still used filler phrases.

**Third attempt (current):** Explicitly banning the filler phrases and requiring tool-name references worked best. The "financial advisor" persona also improved tone — more direct, less cheerful.

### Model choice

`claude-3-5-haiku-20241022` — fast (~150ms p50), cheap (~$0.001 per summary), and excellent at following formatting instructions. The summary is short enough that Haiku vs. Sonnet quality difference is negligible.

### Fallback

If the Anthropic API call fails (network error, rate limit, invalid key), the fallback in `app/api/audit/route.ts` generates a templated summary:

- For optimal stacks: "Your AI stack of N tools is well-optimized. You're spending $X/mo and we found no significant overspend. Keep reviewing quarterly as pricing and alternatives evolve."
- For stacks with savings: "Your AI stack has N high-priority optimization opportunities. By acting on these recommendations, you could save $X/month ($Y/year) — without sacrificing capability. The biggest gains come from right-sizing plans to your actual team usage and eliminating redundant tool overlap."

The fallback is intentionally honest and still useful — it doesn't fabricate specific tool mentions.
