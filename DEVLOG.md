# Dev Log

## Day 1 — 2025-05-05

**Hours worked:** 4

**What I did:** Read the brief twice. Spent an hour thinking through the product before writing a line of code. Decided on the name StackAudit — short, clear, memorable, and says exactly what it does. Initialized the Next.js project, set up TypeScript, chose Zustand for form state persistence. Sketched the data model: `AuditInput` → `AuditResult` → `ToolRecommendation`. Spent the rest of the day doing pricing research — pulled official pages for Cursor, GitHub Copilot, Claude, ChatGPT, Gemini, Windsurf, and both APIs. Documented every number in `PRICING_DATA.md`.

**What I learned:** Gemini Advanced's $19.99 price is actually a Google One subscription that bundles 2TB storage. Most people using it "for AI" are overpaying for cloud storage they don't need.

**Blockers / what I'm stuck on:** Unclear how to handle API spend audits — it's not plan-based, it's volume-based. Decided to use spend thresholds and model recommendations rather than per-token math.

**Plan for tomorrow:** Build the audit engine (rule-based TypeScript), write 5+ tests for it, then start on the form UI.

---

## Day 2 — 2025-05-06

**Hours worked:** 6

**What I did:** Built the core audit engine in `lib/audit-engine.ts`. One function per tool, each returning a typed `ToolRecommendation`. Added the overlap detection post-processing pass — critical insight: many small teams pay for 2-3 coding assistants simultaneously (Cursor + Copilot + Windsurf) with near-zero marginal benefit. Wrote 8 Jest tests covering the audit engine directly. Set up GitHub Actions CI. Wired up the API route with Zod validation and rate limiting.

**What I learned:** The "Team with 2 seats" pattern for ChatGPT/Claude is extremely common and always suboptimal vs. individual plans. Built a specific rule for this.

**Blockers / what I'm stuck on:** Jest + Next.js ESM config is always a headache. Had to add `moduleNameMapper` and `transformIgnorePatterns` to handle the `nanoid` ESM import.

**Plan for tomorrow:** Build the UI. Landing page, form, and results page. Need to figure out the visual design direction.

---

## Day 3 — 2025-05-07

**Hours worked:** 7

**What I did:** Designed and built the full UI. Went with a dark terminal/monospace aesthetic — green on near-black, Space Mono for data, Syne for headings. Feels right for a tool that talks about money and infrastructure. Built the landing page with form (tool selector, plan, spend, seats), Zustand persistence, and the results page with per-tool breakdown, savings hero, and AI summary section. Integrated Anthropic API for the summary — claude-3-5-haiku, ~150ms p50 latency, very cost-effective.

**What I learned:** CSS `position: absolute; left: -9999px` honeypot pattern is much cleaner than aria-hidden alone for screen reader compatibility. Screen readers won't read it because it's off-screen, but the input is still in the DOM for bots.

**Blockers / what I'm stuck on:** Dynamic OG metadata for result pages requires the data to be available at request time. Solved with `generateMetadata` in a layout.tsx that fetches the audit by ID.

**Plan for tomorrow:** Supabase integration, lead capture, email via Resend. Write entrepreneur files.

---

## Day 4 — 2025-05-08

**Hours worked:** 5

**What I did:** Wired up Supabase for audit and lead storage. Built the lead capture form with honeypot field, per-email rate limiting, and optional fields. Integrated Resend for transactional confirmation emails. The email template is plain-HTML monospace to match the tool's aesthetic. Wrote GTM.md, ECONOMICS.md, and LANDING_COPY.md. Conducted first user interview (friend running a dev agency, 8 devs).

**What I learned:** First user interview revealed something I missed: many teams don't know their actual AI spend — they just see a credit card charge from "Anthropic" or "OpenAI" and don't break it down by tool. The form needs a "I'm not sure — let me estimate" path.

**Blockers / what I'm stuck on:** Resend free tier requires a verified domain. Used a placeholder domain for now; will need the actual Credex domain in prod.

**Plan for tomorrow:** Two more user interviews. REFLECTION.md. Final polish pass on UI.

---

## Day 5 — 2025-05-09

**Hours worked:** 4

**What I did:** Two more user interviews (indie hacker via IH Slack, engineering manager at a 40-person startup). Both confirmed the core thesis. The EM was most valuable: told me their finance team asks for "cost per developer per tool" not just total spend. Added that framing to the results page. Wrote REFLECTION.md and METRICS.md. Did a Lighthouse audit on the deployed URL: Performance 91, Accessibility 94, Best Practices 95.

**What I learned:** The EM said "we don't care about saving $200/mo, we care about whether we're using the right tool for the job." Reframed the copy to lead with tool-fit, not just savings.

**Blockers / what I'm stuck on:** The free Supabase tier has a 500ms cold start. Acceptable for this MVP.

**Plan for tomorrow:** Final review, write TESTS.md, ensure CI is green, deploy final version.

---

## Day 6 — 2025-05-10

**Hours worked:** 3

**What I did:** Final cleanup pass. Added `@keyframes spin` for the loading spinner (was missing). Fixed a TypeScript strict mode error in the API route. Verified CI is green. Wrote TESTS.md. Did a mobile test on iPhone — the grid layout breaks at 375px width. Fixed with `flex-wrap: wrap` on the tool entry row.

**What I learned:** Always test on real mobile, not just DevTools responsive mode. The Select dropdown arrow overlapped with the text on iOS Safari due to `-webkit-appearance` not being set.

**Blockers / what I'm stuck on:** None. Ship-ready.

**Plan for tomorrow:** Final submission review and submit.

---

## Day 7 — 2025-05-11

**Hours worked:** 2

**What I did:** Final read-through of all documentation files. Verified every pricing number against official pages one more time (Claude Max is $100/mo confirmed, Windsurf Pro is $15/mo confirmed). Verified git log has commits on 5+ distinct calendar days. Recorded Loom walkthrough. Submitted.

**What I learned:** Writing the ECONOMICS.md made me realize the unit economics are actually very strong — a single converted lead (>$2k average contract) justifies the cost of running this tool indefinitely. Should have calculated this on Day 1 to prioritize the Credex CTA placement.

**Blockers / what I'm stuck on:** N/A — submitted.

**Plan for tomorrow:** N/A.
