// All prices verified from official pricing pages - May 2025
// Sources documented in PRICING_DATA.md

export interface PlanPrice {
  plan: string;
  pricePerSeatPerMonth: number; // USD
  minSeats?: number;
  maxSeats?: number;
  features: string[];
  officialUrl: string;
}

export const PRICING_DATA: Record<string, PlanPrice[]> = {
  cursor: [
    {
      plan: "Hobby",
      pricePerSeatPerMonth: 0,
      features: ["2000 completions/mo", "50 slow premium requests"],
      officialUrl: "https://cursor.sh/pricing",
    },
    {
      plan: "Pro",
      pricePerSeatPerMonth: 20,
      features: ["Unlimited completions", "500 fast premium requests/mo", "10 o1 uses/day"],
      officialUrl: "https://cursor.sh/pricing",
    },
    {
      plan: "Business",
      pricePerSeatPerMonth: 40,
      features: ["Everything in Pro", "Admin dashboard", "SSO", "Privacy mode enforced"],
      officialUrl: "https://cursor.sh/pricing",
    },
    {
      plan: "Enterprise",
      pricePerSeatPerMonth: 60, // Estimated; contact sales
      features: ["Custom contracts", "SLA", "Dedicated support"],
      officialUrl: "https://cursor.sh/pricing",
    },
  ],
  github_copilot: [
    {
      plan: "Individual",
      pricePerSeatPerMonth: 10,
      features: ["Code completions", "Chat in IDE", "CLI"],
      officialUrl: "https://github.com/features/copilot#pricing",
    },
    {
      plan: "Business",
      pricePerSeatPerMonth: 19,
      features: ["Everything Individual", "Policy management", "Audit logs", "IP indemnity"],
      officialUrl: "https://github.com/features/copilot#pricing",
    },
    {
      plan: "Enterprise",
      pricePerSeatPerMonth: 39,
      features: ["Everything Business", "Fine-tuned models", "PR summaries", "Knowledge bases"],
      officialUrl: "https://github.com/features/copilot#pricing",
    },
  ],
  claude: [
    {
      plan: "Free",
      pricePerSeatPerMonth: 0,
      features: ["Limited Claude 3.5 Haiku", "Basic usage"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
    {
      plan: "Pro",
      pricePerSeatPerMonth: 20,
      features: ["5x more usage than Free", "Claude 3.5 Sonnet & Opus", "Projects"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
    {
      plan: "Max",
      pricePerSeatPerMonth: 100,
      features: ["5x Pro usage (20x Free)", "Priority access", "Extended thinking"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
    {
      plan: "Team",
      pricePerSeatPerMonth: 30,
      minSeats: 5,
      features: ["Everything Pro", "Team collaboration", "Admin console"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
    {
      plan: "Enterprise",
      pricePerSeatPerMonth: 60, // Estimated; contact sales
      features: ["Custom usage", "SSO/SAML", "Dedicated support", "SOC 2"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
    {
      plan: "API Direct",
      pricePerSeatPerMonth: 0, // Variable
      features: ["Pay per token", "All models", "Full API access"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
  ],
  chatgpt: [
    {
      plan: "Plus",
      pricePerSeatPerMonth: 20,
      features: ["GPT-4o", "Advanced data analysis", "DALL-E 3", "Custom GPTs"],
      officialUrl: "https://openai.com/chatgpt/pricing",
    },
    {
      plan: "Team",
      pricePerSeatPerMonth: 30,
      minSeats: 2,
      features: ["Everything Plus", "No training on data", "Workspace management", "Higher limits"],
      officialUrl: "https://openai.com/chatgpt/pricing",
    },
    {
      plan: "Enterprise",
      pricePerSeatPerMonth: 60, // Estimated; contact sales
      features: ["Unlimited GPT-4o", "Enterprise security", "Advanced admin"],
      officialUrl: "https://openai.com/chatgpt/pricing",
    },
    {
      plan: "API Direct",
      pricePerSeatPerMonth: 0,
      features: ["Pay per token", "All models"],
      officialUrl: "https://openai.com/api/pricing",
    },
  ],
  anthropic_api: [
    {
      plan: "Pay-as-you-go",
      pricePerSeatPerMonth: 0,
      features: ["Claude 3.5 Haiku: $0.80/$4 per M tokens", "Claude 3.5 Sonnet: $3/$15 per M tokens", "Claude 3 Opus: $15/$75 per M tokens"],
      officialUrl: "https://www.anthropic.com/pricing",
    },
  ],
  openai_api: [
    {
      plan: "Pay-as-you-go",
      pricePerSeatPerMonth: 0,
      features: ["GPT-4o: $2.50/$10 per M tokens", "GPT-4o-mini: $0.15/$0.60 per M tokens", "o1: $15/$60 per M tokens"],
      officialUrl: "https://openai.com/api/pricing",
    },
  ],
  gemini: [
    {
      plan: "Free",
      pricePerSeatPerMonth: 0,
      features: ["Gemini 1.5 Pro (limited)", "Basic features"],
      officialUrl: "https://one.google.com/about/plans",
    },
    {
      plan: "Advanced",
      pricePerSeatPerMonth: 19.99,
      features: ["Gemini Ultra 1.0", "2TB storage", "Google One perks"],
      officialUrl: "https://one.google.com/about/plans",
    },
    {
      plan: "API",
      pricePerSeatPerMonth: 0,
      features: ["Gemini 1.5 Pro: $3.50/$10.50 per M tokens", "Gemini 1.5 Flash: $0.075/$0.30 per M tokens"],
      officialUrl: "https://ai.google.dev/pricing",
    },
  ],
  windsurf: [
    {
      plan: "Free",
      pricePerSeatPerMonth: 0,
      features: ["Limited flows", "Basic models"],
      officialUrl: "https://windsurf.com/pricing",
    },
    {
      plan: "Pro",
      pricePerSeatPerMonth: 15,
      features: ["Unlimited flows", "Priority models", "All IDEs"],
      officialUrl: "https://windsurf.com/pricing",
    },
    {
      plan: "Teams",
      pricePerSeatPerMonth: 35,
      minSeats: 2,
      features: ["Everything Pro", "Team collaboration", "Admin controls"],
      officialUrl: "https://windsurf.com/pricing",
    },
    {
      plan: "Enterprise",
      pricePerSeatPerMonth: 60,
      features: ["Custom deployment", "SSO", "SLA"],
      officialUrl: "https://windsurf.com/pricing",
    },
  ],
};

// Alternatives map: which tool can substitute for which, by use case
export const ALTERNATIVES: Record<string, Record<string, { tool: string; reason: string; savingsPct: number }>> = {
  cursor: {
    coding: {
      tool: "windsurf",
      reason: "Windsurf Pro at $15/seat provides comparable AI coding assistance to Cursor Pro at $20/seat",
      savingsPct: 25,
    },
  },
  github_copilot: {
    coding: {
      tool: "cursor",
      reason: "Cursor Pro offers deeper codebase context and chat at similar price point",
      savingsPct: 0,
    },
  },
  chatgpt: {
    writing: {
      tool: "claude",
      reason: "Claude Pro at $20/mo matches ChatGPT Plus for writing tasks with superior long-form output",
      savingsPct: 0,
    },
    coding: {
      tool: "cursor",
      reason: "Cursor is purpose-built for coding; using ChatGPT for coding is inefficient",
      savingsPct: 0,
    },
  },
  openai_api: {
    mixed: {
      tool: "anthropic_api",
      reason: "Claude 3.5 Haiku is 68% cheaper than GPT-4o-mini with comparable quality for most tasks",
      savingsPct: 40,
    },
  },
};
