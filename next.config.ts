import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow Supabase, Anthropic, Resend as external packages in server components
  serverExternalPackages: ["@anthropic-ai/sdk", "@supabase/supabase-js", "resend"],

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
