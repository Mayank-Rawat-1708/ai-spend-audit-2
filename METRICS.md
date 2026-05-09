# Metrics

## North Star Metric

**Credex consultations booked per week**

Why: This is the metric that directly maps to Credex revenue. Everything upstream (audits, email captures, high-savings CTA clicks) exists to drive this number. DAU is wrong for a tool people use once a quarter. Total audits is a vanity metric if none convert. Consultations booked is the moment the tool has done its job — and it's measurable without a CRM.

---

## 3 Input Metrics

**1. Audit completion rate** (visitors → audit submitted)
- Measures: Is the form clear enough? Do people understand what to enter?
- Target: ≥40%
- Leading indicator for everything downstream

**2. Email capture rate** (audits completed → email submitted)
- Measures: Is the value shown in the audit compelling enough to earn contact info?
- Target: ≥25%
- The bridge between product usage and sales pipeline

**3. High-savings rate** (audits where monthly savings > $500)
- Measures: Are we reaching the right users (teams with real spend, not solo devs on free plans)?
- Target: ≥15% of audits
- Determines whether the Credex CTA fires often enough to drive consultations

---

## What I'd instrument first

1. **Audit submitted event** — with `{ toolCount, totalCurrentSpend, useCase, teamSize }`. This tells us user profile immediately.
2. **Audit result viewed** — with `{ auditId, totalMonthlySavings, highSavings: boolean }`. Distinguishes people who submitted from people who actually saw the results (some may navigate away).
3. **Lead form submitted** — with `{ auditId, monthlySavings }`. The conversion event.
4. **Credex CTA clicked** — only shown for >$500/mo savings cases. Click rate here tells us if the CTA placement/copy is working.
5. **Share URL copied** — measures viral coefficient. If >10% of users copy the link, organic distribution is real.

Implementation: Plausible.io (privacy-friendly, no GDPR consent banner needed) for page views + custom events via their API. Would take 2 hours to instrument fully.

---

## What triggers a pivot decision

**Pivot if, after 200 audits:**

- Email capture rate < 10% — the audit results aren't compelling enough. Either the savings numbers are too low (wrong ICP), or the form-to-value moment is broken.
- High-savings rate < 5% — we're reaching the wrong users (too many solo devs on free plans, not enough team leads with real spend). Distribution channels need to shift.
- Consultations/emails < 3% — the Credex CTA isn't converting even for high-savings users. Either the trust bridge to Credex isn't working, or the savings aren't real enough to motivate action.

**Specific number:** If week 4 shows 0 Credex consultations booked despite 50+ audits, the funnel has a broken step. Run a 5-user session to watch people use the tool and find where they stop.
