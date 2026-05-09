"use client";
import { useState, useEffect, use } from "react";
import type { AuditResult } from "@/types";
import Header from "@/components/Header";
import SavingsHero from "@/components/SavingsHero";
import RecommendationCard from "@/components/RecommendationCard";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import CredexCTA from "@/components/CredexCTA";
import ShareBar from "@/components/ShareBar";

function LoadingScreen() {
  return (
    <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
      <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3, borderColor: "var(--border)", borderTopColor: "var(--green)" }} />
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        Loading audit...
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, textAlign: "center", padding: "0 20px" }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 64, color: "var(--text-dim)", lineHeight: 1 }}>404</div>
      <p style={{ color: "var(--text-muted)", fontSize: 15, maxWidth: 320, lineHeight: 1.6 }}>
        Audit not found. It may have expired or the link is incorrect.
      </p>
      <a href="/" className="btn btn-secondary" style={{ marginTop: 8 }}>
        ← Run a new audit
      </a>
    </div>
  );
}

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Try localStorage (just submitted from same browser)
    try {
      const cached = localStorage.getItem(`audit_${id}`);
      if (cached) {
        const parsed = JSON.parse(cached) as AuditResult;
        setResult(parsed);
        setLoading(false);
        return;
      }
    } catch {}

    // 2. Try URL-encoded data (fallback without Supabase)
    const urlParams = new URLSearchParams(window.location.search);
    const encoded = urlParams.get("d");
    if (encoded) {
      try {
        const decoded = JSON.parse(atob(encoded)) as AuditResult;
        setResult(decoded);
        setLoading(false);
        return;
      } catch {}
    }

    // 3. Fetch from API (Supabase-backed)
    fetch(`/api/result/${id}`)
      .then(r => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((data: AuditResult) => {
        setResult(data);
        setLoading(false);
      })
      .catch(() => {
        setResult(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <LoadingScreen />;
  if (!result) return <NotFound />;

  const isHighSavings = result.totalMonthlySavings > 500;
  const highRecs = result.recommendations.filter(r => r.severity === "high");
  const otherRecs = result.recommendations.filter(r => r.severity !== "high");

  return (
    <div className="grid-bg" style={{ minHeight: "100dvh" }}>
      <Header
        rightSlot={
          <a
            href="https://credex.rocks"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--text-muted)",
              textDecoration: "none",
              letterSpacing: "0.08em",
              display: "none",
            }}
          >
            credex.rocks ↗
          </a>
        }
      />

      <main className="container" style={{ paddingBottom: 80 }}>

        {/* Savings hero */}
        <SavingsHero result={result} />

        {/* AI Summary */}
        {result.aiSummary && (
          <section className="anim-fade-up-1" style={{ padding: "28px 0", borderBottom: "1px solid var(--border)" }}>
            <div className="label" style={{ marginBottom: 12 }}>◈ AI Analysis</div>
            <blockquote style={{
              fontSize: 14,
              color: "var(--text-muted)",
              lineHeight: 1.75,
              maxWidth: 680,
              fontStyle: "italic",
              borderLeft: "2px solid var(--green-mid)",
              paddingLeft: 18,
              margin: 0,
            }}>
              {result.aiSummary}
            </blockquote>
          </section>
        )}

        {/* Credex CTA — high savings only, shown BEFORE the recommendations */}
        {isHighSavings && (
          <div className="anim-fade-up-2" style={{ paddingTop: 24 }}>
            <CredexCTA monthlySavings={result.totalMonthlySavings} />
          </div>
        )}

        {/* Per-tool recommendations */}
        <section className="anim-fade-up-2" style={{ paddingTop: 32 }}>
          <div className="label" style={{ marginBottom: 16 }}>Per-Tool Breakdown</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {/* High priority first */}
            {highRecs.length > 0 && (
              <>
                {highRecs.map((rec, i) => (
                  <RecommendationCard key={`high-${i}`} rec={rec} />
                ))}
                {otherRecs.length > 0 && (
                  <div style={{ borderTop: "1px solid var(--border)", margin: "4px 0" }} />
                )}
              </>
            )}
            {otherRecs.map((rec, i) => (
              <RecommendationCard key={`other-${i}`} rec={rec} />
            ))}
          </div>
        </section>

        {/* Cost-per-dev callout */}
        {result.input.teamSize > 1 && (
          <div className="anim-fade-up-3" style={{
            marginTop: 24,
            padding: "16px 20px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            alignItems: "center",
          }}>
            <div>
              <div className="label" style={{ marginBottom: 4 }}>Cost per developer / month</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: "var(--text)" }}>
                ${(result.totalCurrentSpend / result.input.teamSize).toFixed(0)}
                <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400, marginLeft: 8 }}>current</span>
              </div>
            </div>
            {result.totalMonthlySavings > 0 && (
              <>
                <div style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: 18 }}>→</div>
                <div>
                  <div className="label" style={{ marginBottom: 4 }}>After optimization</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: "var(--green)" }}>
                    ${(result.totalProjectedSpend / result.input.teamSize).toFixed(0)}
                    <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400, marginLeft: 8 }}>projected</span>
                  </div>
                </div>
              </>
            )}
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", marginLeft: "auto" }}>
              Benchmark: Series A avg ~$120/dev/mo
            </div>
          </div>
        )}

        <hr className="divider" />

        {/* Lead capture */}
        <div className="anim-fade-up-3">
          <LeadCaptureForm
            auditId={result.id}
            monthlySavings={result.totalMonthlySavings}
            isOptimal={result.isOptimal}
          />
        </div>

        <div style={{ height: 24 }} />

        {/* Share */}
        <div className="anim-fade-up-4">
          <ShareBar auditId={result.id} monthlySavings={result.totalMonthlySavings} />
        </div>

      </main>

      <footer style={{ borderTop: "1px solid var(--border)", padding: "20px 0", marginTop: 24 }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.06em" }}>
            STACKAUDIT by Credex · credex.rocks
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.06em" }}>
            Pricing data verified {new Date(result.createdAt).toLocaleDateString()}
          </span>
        </div>
      </footer>
    </div>
  );
}
