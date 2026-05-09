# Architecture

## System Diagram

```mermaid
graph TD
    A[User: Landing Page] --> B[Spend Input Form]
    B --> C{Form State\nZustand + localStorage}
    C --> D[POST /api/audit]
    D --> E[Zod Validation]
    E --> F[Audit Engine\nRule-based TypeScript]
    F --> G[Anthropic API\nSummary Generation]
    G --> H{Supabase\nOptional}
    H --> I[Return AuditResult JSON]
    I --> J[localStorage cache]
    J --> K[Results Page /result/:id]
    K --> L[Lead Capture Form]
    L --> M[POST /api/lead]
    M --> N[Supabase leads table]
    M --> O[Resend Email]
    K --> P[Share URL with OG tags]
    P --> Q[GET /api/result/:id\nPII-stripped public view]
```

## Data Flow: Input → Audit Result

1. **User fills form** → Zustand store persists to `localStorage` on every keystroke.
2. **Submit** → `POST /api/audit` with `{ tools[], teamSize, useCase }`.
3. **Validation** → Zod schema checks all fields; rate limiter checks IP.
4. **Audit Engine** → Pure TypeScript rules, one function per tool. Each returns a `ToolRecommendation` with `recommendedAction`, `projectedSpend`, `monthlySavings`, and a `reason` string a finance person can verify.
5. **Overlap detection** → Post-processing pass flags users paying for 2+ competing coding assistants simultaneously.
6. **AI Summary** → Anthropic `claude-3-5-haiku-20241022` receives the full recommendation list and generates a 80-100 word plain-English summary. Falls back to a templated summary if the API call fails or times out.
7. **Storage** → If Supabase is configured, the full `AuditResult` is stored. Otherwise the result is returned to the client and cached in `localStorage`.
8. **Redirect** → Client navigates to `/result/:id`.

## Stack Choice

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router) | Per-page OG metadata via `generateMetadata`, API routes, SSR, zero-config Vercel deploy |
| Language | TypeScript | Type-safe audit engine; catches plan mismatches at compile time |
| Styling | Global CSS + CSS variables | Full control over custom design system; no Tailwind overhead for non-utility patterns |
| State | Zustand + persist middleware | Simple, typed, persists form across reloads |
| Validation | Zod | Schema matches TypeScript types; great error messages |
| DB | Supabase (PostgreSQL) | Free tier, row-level security, instant REST API |
| Email | Resend | Developer-friendly, free tier, simple API |
| AI | Anthropic claude-3-5-haiku | Fast, cheap, excellent for structured summarization |
| Deploy | Vercel | Zero-config Next.js, edge network, environment variable management |

## Scaling to 10k Audits/Day

- **Rate limiting**: Move from in-memory to Redis (Upstash) on the edge. Current implementation resets on server restart.
- **Supabase connection pooling**: Enable PgBouncer mode; at 10k audits/day (~7 req/min peak) a single Supabase project handles it, but connection pooling prevents cold-start spikes.
- **AI summary**: Add a job queue (Inngest or Trigger.dev) so summary generation is async — return the audit immediately, update with summary when ready via polling or WebSocket.
- **Static OG images**: Generate per-audit OG images server-side with `@vercel/og` instead of a single static image.
- **CDN**: Vercel's edge cache already handles static assets; add `Cache-Control: public, s-maxage=3600` to the public audit fetch route.
