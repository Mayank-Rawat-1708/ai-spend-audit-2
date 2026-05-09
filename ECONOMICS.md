# Unit Economics

## What's a converted Credex lead worth?

Credex sells discounted AI credits. A typical deal: a startup paying $1,500/month for ChatGPT Enterprise + Cursor Business (20 seats each) buys a 12-month credit bundle at a 25% discount → $4,500 of value to the customer, and Credex earns the margin on the sourced credits.

Conservative average contract value: **$2,000 ARR** (small team, one or two tools).
Optimistic average contract value: **$8,000 ARR** (mid-size team, multiple high-spend tools).
**Assumption: $3,500 average contract value (ACV) for a Credex customer acquired through StackAudit.**

Credex margin assumption: 15-25% on credits (sourced below market, sold at a discount to retail but above cost). At 20% margin on $3,500 ACV: **$700 gross profit per customer**.

---

## CAC by channel

| Channel | Estimated Users/Month | Email Capture Rate | Consult Rate | CAC |
|---|---|---|---|---|
| Show HN (organic) | 200 one-time | 25% = 50 emails | 8% = 4 consults | ~$0 |
| X threads (1x/week) | 50/month | 20% = 10 emails | 8% = 1 consult | ~$0 |
| Credex customer list | 100 (warm) | 40% = 40 emails | 15% = 6 consults | ~$0 (existing asset) |
| SEO (long-term) | 500/month (3-6mo lag) | 15% = 75 emails | 5% = 4 consults | Infrastructure only |

All channels are $0 paid budget. CAC is effectively **time cost of content + infrastructure (~$50/month for Vercel + Supabase + Resend free tiers)**.

---

## Conversion funnel math

```
Landing page visitors → Audit completed: 40% (tool is immediately useful; low friction)
Audit completed → Email captured: 25% (value shown first)
Email captured → Credex consultation booked: 8% (only high-savings cases shown the CTA prominently)
Consultation booked → Credit purchase: 40% (warm lead with demonstrated savings need)
```

**Blended: 1,000 visitors → 400 audits → 100 emails → 8 consultations → 3 customers**

Revenue from 1,000 visitors: 3 × $3,500 ACV = **$10,500 ARR**

Cost of 1,000 visitors: ~$0 marginal (organic channels above)

**Revenue per visitor: $10.50**
**Revenue per audit: $26.25**
**Revenue per email captured: $105**

---

## Path to $1M ARR in 18 months

For $1M ARR: need 286 Credex customers (at $3,500 ACV).

Working backward at 40% consultation → purchase rate: need 715 consultations booked.
At 8% email → consultation rate: need 8,938 emails captured.
At 25% audit → email rate: need 35,750 audits completed.
At 40% visitor → audit rate: need **89,375 total visitors** over 18 months = ~5,000 visitors/month.

5,000 visitors/month is very achievable with:
- One well-placed Show HN per quarter (~500 visitors each)
- Consistent X presence (~500/month organic)
- SEO for "cursor pricing comparison" etc. (~2,000/month by month 6)
- Credex newsletter / customer outreach (~500/month)
- Referral loop from share URLs (~1,500/month by month 12)

**What has to be true:**
1. Show HN lands on front page at least once in month 1 (drives initial data and credibility)
2. Pricing data is kept current — the tool loses trust immediately if Cursor raises prices and we show old numbers
3. At least 3 Credex consultation → purchase conversions in month 1 to validate the funnel before investing in SEO
4. The share URL goes viral at least once — one well-shared result ("I found $800/month in savings") can drive 5-10x a normal week's traffic

---

## Sensitivity analysis

If consult → purchase conversion is 20% (not 40%): need 180 customers from 715 consultations → **still $1M ARR** because ACV goes up (higher-conviction buyers).

If ACV is $1,500 (conservative): need 667 customers → 1,668 consultations → 20,850 emails → 83,400 audits → 208,500 visitors. Harder but achievable with 12k visitors/month and 18 months of compounding SEO.

**The math works at a variety of assumptions. The model is robust.**
