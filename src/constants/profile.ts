export const SITE_URL = "https://manavsaliya.dev";

export const PROFILE = {
  name: "Manav Saliya",
  role: "Full-Stack Engineer",
  location: "Surat, Gujarat, India",
  email: "manavsaliya12@gmail.com",
  headline: "I build real-time platforms that run live businesses.",
  subheadline:
    "Full-Stack Engineer with 3+ years shipping production real-time, multi-tenant, IoT and computer-vision systems in Laravel, Node.js, React and Python.",
  availability: "Open to full-stack and real-time backend roles. Remote across India.",
  summary:
    "Shipped a 5-service quarry automation platform live at multiple plants, GPS ingestion for 1,000+ concurrent devices under 150ms, a hardware-agnostic CV pipeline across 6 ONNX providers and a gVisor-sandboxed live-browser product. Cut onboarding time 40% and dashboard load times 50–60%.",
  resumePdf: "/manav-saliya-resume.pdf",
  socials: [
    { name: "Email", href: "mailto:manavsaliya12@gmail.com", icon: "mail" },
    { name: "GitHub", href: "https://github.com/Manavsaliya", icon: "github" },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/manavsaliya12",
      icon: "linkedin",
    },
    { name: "X", href: "https://x.com/manavsaliya12", icon: "x" },
  ],
} as const;

export interface Metric {
  value: string;
  label: string;
}

export const METRICS: Metric[] = [
  { value: "10+", label: "production platforms owned end to end" },
  { value: "1,024+", label: "GPS trackers ingested live, under 150ms" },
  { value: "50–60%", label: "faster dashboards via caching and query tuning" },
  { value: "40%", label: "faster customer onboarding at Cardeed" },
];

export const OUTCOMES = [
  {
    title: "Speed you can measure",
    body: "Dashboards 50–60% faster, deploys 33% faster, background jobs ~70% faster, and attendance updates from ~30s to sub-second.",
  },
  {
    title: "Systems that keep running",
    body: "Offline-first gates, self-recovering watchdogs and fail-closed sandboxes keep live plants and live products online through network and hardware failures.",
  },
  {
    title: "Money and access done safely",
    body: "Stripe Connect payouts, 6 payment gateways, RBAC, 2FA and HMAC-signed APIs, gated on Pest, Vitest and Playwright suites before every release.",
  },
] as const;
