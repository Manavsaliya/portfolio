export interface Experience {
  company: string;
  location: string;
  title: string;
  start: string;
  end: string;
  bullets: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    company: "Byte Builders Co",
    location: "Surat",
    title: "Full-Stack Engineer",
    start: "2024-09-01",
    end: "current",
    bullets: [
      "Owned 10+ production platforms end to end across fleet telemetry, quarry IoT, computer vision, car rental, hospitality and HR, delivering architecture, backend, UI, Docker and CI/CD for each.",
      "Cut dashboard load times 50–60% with caching and query tuning, deployment time 33% and background-job latency ~70% on a Redis queue, and took attendance updates from ~30s to sub-second by replacing polling with WebSockets.",
      "Secured money and access flows (Stripe, Stripe Connect payouts, 6 payment gateways, RBAC, 2FA, HMAC-signed APIs) and gated every release on Pest, Vitest and Playwright suites so regressions are caught before deploy.",
    ],
  },
  {
    company: "DecodeX",
    location: "Surat",
    title: "Full-Stack Developer",
    start: "2023-07-01",
    end: "2024-08-31",
    bullets: [
      "Architected OmkarInfra, a multi-tenant quarry ERP/CRM (React, Node.js, TypeScript, MongoDB, Redis) with JWT/RBAC, per-request audit logs and automated dispatch-to-invoice workflows, cutting invoice turnaround to under 24 hours and overdue payments 25%; re-modeled MongoDB schemas and aggregations for 50–60% faster queries and cut resource use 60% with caching.",
      "Built Walkabout (React Native, WebSocket) with real-time chat and a server-side calendar-packing algorithm that cut load time from 5–7s to 1–2s; delivered a quarry accounting system with OCR plate/weight capture and a DICOM viewer.",
    ],
  },
];

export const EDUCATION = {
  school: "Gujarat Technological University (GTU)",
  degree: "B.E. Information Technology",
  detail: "CGPA 8.46",
  period: "May 2020 – June 2023",
};
