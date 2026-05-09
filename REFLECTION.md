# Reflection

## 1. The hardest bug I hit this week

On Day 2, the audit engine tests were passing locally but the CI pipeline kept failing with:

```
SyntaxError: Cannot use import statement in a CommonJS module
```

The error pointed to `nanoid` — which ships as pure ESM in v4+. Jest, by default, runs in CommonJS mode and doesn't transform `node_modules`. 

My initial hypothesis was wrong: I thought the issue was with my own TypeScript configuration. I spent 45 minutes checking `tsconfig.json`, switching `module` settings, and adding `"type": "module"` to `package.json` — which broke everything else.

The correct diagnosis: Jest needs to be told to transform `nanoid` despite it being in `node_modules`. I added `transformIgnorePatterns: ["/node_modules/(?!(nanoid)/)"]` to `jest.config.js` and added a `moduleNameMapper` entry to handle the ESM-style import path. Tests passed. CI went green.

The specific lesson: when debugging a module format error, check *which package* is causing it before touching your own config. `npm ls nanoid` would have shown me it was v4 ESM immediately.

---

## 2. A decision I reversed mid-week

On Day 1, I planned to use Tailwind CSS utility classes throughout. By Day 3 when I started building the UI, I reversed this.

The reason: the design I was going for (terminal aesthetic, specific CSS variables for the color system, custom scanline overlay) required so many Tailwind customizations that I was fighting the framework rather than using it. The global CSS with CSS variables approach let me define `var(--green)`, `var(--bg-card)`, etc. once and use them everywhere — including in inline styles for dynamic values (severity colors, action colors) that Tailwind can't handle without arbitrary values.

I kept Tailwind for structural utilities (`flex`, `grid-bg` as a custom class, `min-h-screen`) but did all aesthetic work in global CSS. The result is more maintainable for this specific design system than a pure Tailwind approach would have been.

---

## 3. What I'd build in week 2

**Priority 1: Benchmark mode.** The engineering manager I interviewed said this was the most valuable missing feature. "Your AI spend per developer is $X — companies your size average $Y." This requires collecting aggregate data (which the lead capture is already positioned to do) and building a simple percentile display. I'd calculate `monthlySpend / teamSize` per audit and bucket by company size and use case.

**Priority 2: PDF export.** Several users mentioned wanting to share the report with a finance person or manager who doesn't click links. A clean PDF with the tool-by-tool breakdown, sourced pricing data, and the AI summary would make this a real deliverable.

**Priority 3: Embeddable widget.** A `<script>` tag drop-in that a VC, accelerator, or "tools for startups" newsletter could embed on their site. Each embed becomes a distribution channel with no ongoing effort. The widget would show a mini audit form and link to the full result on stackaudit.credex.rocks.

**Priority 4: Referral codes.** Share your report URL → referral code auto-applied → both parties get "first to know" status for new Credex credit batches. Drives the viral loop without paid spend.

---

## 4. How I used AI tools

**Claude (claude.ai):** Used heavily for drafting the audit engine logic reasoning — specifically the justification text in each `reason` field. I'd write the rule ("Business plan with ≤3 seats → downgrade to Pro"), then ask Claude to write a finance-defensible explanation. I then edited each one for specificity and accuracy. I didn't trust Claude to produce the savings calculations or the plan-to-plan comparison logic — those need to be exact numbers from official pricing pages.

**Cursor:** Used for code completion throughout — TypeScript types, API route boilerplate, React component structure. It's fast for scaffold code.

**One specific case where AI was wrong:** I asked Claude to verify the ChatGPT Team plan minimum seat count. It said "there is no minimum." The official OpenAI pricing page clearly shows a 2-seat minimum. I caught this because I always verify pricing numbers against the vendor's actual pricing page before putting them in `PRICING_DATA.md`. The AI confidently stated wrong information about a concrete pricing detail — exactly the kind of thing you can't trust LLMs for without verification.

---

## 5. Self-ratings

| Dimension | Rating | Reason |
|---|---|---|
| Discipline | 7/10 | Committed to spread across 7 days; could have gone deeper on Days 5-6 |
| Code quality | 8/10 | Typed throughout, clear abstractions (one function per tool), graceful degradation — but no React error boundaries |
| Design sense | 8/10 | The terminal aesthetic is intentional and consistent; the results page screenshot will get shared |
| Problem-solving | 9/10 | ESM/Jest bug, OG metadata architecture, honeypot implementation — all solved cleanly |
| Entrepreneurial thinking | 7/10 | Strong on GTM channels and user interviews; could have been more creative on the viral mechanic |
