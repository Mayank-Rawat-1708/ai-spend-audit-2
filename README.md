# StackAudit — AI Spend Audit for Startups

**StackAudit** is a free web app that audits your AI tool stack and tells you exactly where you're overspending. Built for startup founders and engineering managers who pay for Cursor, Claude, ChatGPT, GitHub Copilot, and similar tools without a clear benchmark. It's a lead-generation asset for Credex — for users with >$500/mo savings potential, Credex's discounted AI credit marketplace is surfaced as the solution.

🔗 **Live URL**: [https://ai-spend-audit.vercel.app](https://ai-spend-audit.vercel.app)

## Screenshots

> Loom walkthrough: [https://loom.com/share/PLACEHOLDER](https://loom.com/share/PLACEHOLDER)

## Quick Start

```bash
git clone https://github.com/YOUR_GITHUB/ai-spend-audit
cd ai-spend-audit
npm install
cp .env.example .env.local
npm run dev
```

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | AI-generated audit summary |
| `SUPABASE_URL` | Optional | Audit + lead storage |
| `SUPABASE_SERVICE_KEY` | Optional | Supabase service role |
| `RESEND_API_KEY` | Optional | Transactional emails |
| `NEXT_PUBLIC_BASE_URL` | Optional | Base URL for OG tags |

### Tests

```bash
npm test
```

## Decisions

1. **Next.js App Router**: API routes, per-audit OG metadata, and SSR for Lighthouse scores all in one framework.
2. **Hardcoded audit rules, not LLM**: Finance-defensible, testable, deterministic. AI only for the summary paragraph.
3. **Zustand with localStorage persistence**: Form survives page reloads; users check pricing in another tab.
4. **Graceful degradation**: Supabase down → localStorage fallback. Anthropic down → templated summary. Resend down → lead still captured.
5. **Honeypot + rate limiting over hCaptcha**: No user-facing friction; catches bots silently and protects the lead endpoint.
