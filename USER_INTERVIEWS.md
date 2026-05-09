# User Interviews

Three conversations with potential users, conducted during the build week. Each 10-15 minutes.

---

## Interview 1 — R.K., CTO, 8-person dev agency (bootstrapped)

**Date:** Day 4 of build week
**Format:** Voice call, 13 minutes

**Background:** Running a dev agency doing product builds for funded startups. Has a team of 6 engineers + 2 PMs. Pays for Cursor Business (6 seats), Claude Pro (personal), and has an OpenAI API key he passes around the team informally.

**Direct quotes:**

> "I see the Anthropic charge and the OpenAI charge on my Amex every month and I honestly have no idea which engineer is burning through the API credits. It's a black box."

> "I've thought about switching everyone off Cursor but the engineers would revolt. They'd probably quit before they'd go back to Copilot."

> "I don't need to save $200 a month. I need to know if I'm paying for the right things. That's different."

**Most surprising thing they said:** He wasn't motivated by the savings number at all. His framing was entirely about *justifiability* — being able to tell a client "yes, we use these AI tools and here's why" rather than just having a pile of subscriptions that happened. The audit as a *rationale* for your stack, not just a savings calculator, was something I hadn't considered.

**What it changed:** I added a framing shift to the results page copy — leading with "right-sized for your team" instead of just "save money." The headline metric stayed as savings (most people are motivated by it) but the sub-copy now emphasizes tool-fit.

---

## Interview 2 — A.M., Indie hacker, solo founder (pre-revenue SaaS)

**Date:** Day 5 of build week
**Format:** DM thread on Indie Hackers → 12-minute voice note exchange

**Background:** Building a B2B SaaS tool solo. Pays for ChatGPT Plus, Claude Pro, Cursor Pro, and Windsurf Pro. Total spend: ~$75/month.

**Direct quotes:**

> "I use all four but if I'm honest I mostly just use Claude and Cursor. The other two I keep 'just in case' which is dumb."

> "I've been meaning to cancel Windsurf for like 3 months. I just forget until the charge shows up."

> "I'd use a tool like this but only if it tells me something I don't already know. If it just says 'hey you're paying for four things' I could figure that out myself."

**Most surprising thing they said:** He already knew he was probably overpaying but hadn't acted on it. The behavioral insight: the gap between knowing you should cancel something and actually cancelling it is huge. A tool that surfaces the inertia and puts a monthly dollar figure on it ("you've been paying $15/mo for Windsurf for 3 months = $45 for nothing") might close that gap better than a generic "optimize your stack" message.

**What it changed:** Added the overlap detection logic to the audit engine. When someone pays for 2+ coding assistants, the tool now explicitly calls this out as "you're paying for overlapping capability" rather than evaluating each tool in isolation. This directly addresses the "I keep it just in case" pattern he described.

---

## Interview 3 — S.P., Engineering Manager, 35-person Series A startup

**Date:** Day 5 of build week
**Format:** Slack DM → 15-minute call

**Background:** EM at a fintech startup. Manages 12 engineers. Has a formal software budget. Pays for GitHub Copilot Business (12 seats), ChatGPT Team (12 seats), and has a $2,000/month OpenAI API budget for a customer-facing feature. Total: ~$2,700/month.

**Direct quotes:**

> "Every quarter our CFO asks me to justify the AI tool spend. I have the invoices but I don't have a benchmark. What are other 12-person eng teams spending?"

> "I actually think we're using Copilot wrong. Half the team prefers Claude for coding and just uses the web interface, which means we're paying for Copilot seats that aren't being used."

> "The API spend is what I really want to optimize. The subscription tools I can rationalize. The API is a variable cost that I have no intuition for."

**Most surprising thing they said:** He said his CFO would be more persuaded by "your cost per engineer per month is $225 — Series A companies your size average $140" than by an absolute savings number. The benchmarking angle is *the* killer feature for this persona. It's what transforms this from a personal tool into a finance-team-ready deliverable.

**What it changed:** Added "cost per developer" framing to the results summary. The benchmark mode (comparing against companies of similar size/stage) moved from "nice to have" to the top of my Week 2 feature list. Also reinforced that the API optimization recommendations need to be more specific — S.P.'s $2k/month API spend needs model-routing advice, not just "consider cheaper models."
