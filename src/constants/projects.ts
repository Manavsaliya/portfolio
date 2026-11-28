export interface Project {
  slug: string;
  name: string;
  oneLiner: string;
  tier: "flagship" | "strong" | "supporting";
  headline?: string;
  tags: string[];
  bullets: string[];
  link?: string;
  github_link?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "quarry-automation",
    name: "Quarry Automation Platform",
    oneLiner:
      "5-service IoT and ERP platform automating vehicle gate access, weighbridge capture and compliance at live quarry plants.",
    tier: "flagship",
    headline: "Live at multiple plants",
    tags: ["Electron", "Laravel 13", "React", "Node.js", "PostgreSQL", "Raspberry Pi"],
    bullets: [
      "Architected and shipped a 5-service platform running live plants end to end: Kata Client (Electron desktop for scales, cameras, NFC), Digital Quarry (Laravel 13 and React ERP with a live monitor per plant), Kata Hub (release and model hub), Quarry Master (cross-plant alerts and accounting) and Hopper (Raspberry Pi gate controller).",
      "Automated RFID boom-gate access and weighbridge dispatch with one active trip per gate; offline master-card trip recovery and a SQLite event queue keep gates running with no network and resync on reconnect.",
      "Replaced GitHub Releases with a self-hosted update hub: delta updates over HTTP range streaming with SHA-512 verification, one-token-one-machine binding, staged push updates and nightly backups with 14-day retention.",
      "Closed the ML loop: plate and cargo frames upload over HMAC-SHA256 APIs, operators correct labels in a Training Center (versioned datasets up to 5 GB, model registry), and retrained YOLO models ship back as versioned packages.",
      "Raised live camera throughput ~12x and closed a production black-screen incident with ONVIF auto-discovery, exponential-backoff reconnects and a self-recovering watchdog.",
    ],
  },
  {
    slug: "nova-gps",
    name: "Nova GPS System",
    oneLiner:
      "Real-time fleet tracking ingesting 1,024+ concurrent hardware trackers at sub-150ms end to end.",
    tier: "flagship",
    headline: "1,024+ trackers, <150ms",
    tags: ["Laravel 12", "Swoole", "React 19", "TimescaleDB", "PostGIS", "Redis"],
    bullets: [
      "Engineered a custom GT06 binary-protocol TCP server in Swoole ingesting 1,024+ concurrent trackers (10s intervals, load-tested) through a TCP → Redis → Reverb pipeline budgeted under 150ms end to end.",
      "Designed a hot/cold TimescaleDB hypertable schema with sub-5ms inserts at full load, plus PostGIS geofencing.",
      "Built SQL-based detection of 10 driving-behavior event types (crashes, harsh braking, fatigue) using window functions, replacing a slower app-level implementation.",
      "Delivered multi-tenant RBAC, a live MapLibre GL map and a Dockerized CI/CD pipeline gated on automated tests.",
    ],
  },
  {
    slug: "nova-surveillance",
    name: "Nova Surveillance System",
    oneLiner:
      "Multi-camera computer-vision platform turning raw video into staff presence and productivity analytics.",
    tier: "flagship",
    headline: "1 image, 6 ONNX providers",
    tags: ["FastAPI", "YOLO", "DeepFace", "ONNX Runtime", "pgvector", "Next.js"],
    bullets: [
      "Built a hardware-agnostic inference layer over 6 ONNX execution providers (CUDA, TensorRT, OpenVINO, ROCm, DirectML, CPU) so one Docker image runs on NVIDIA, AMD and Intel hardware.",
      "Designed cross-camera re-identification (512-dim face embeddings, pgvector similarity search) in an async worker pool that keeps multi-camera detection real-time.",
      "Decoupled face recognition into a multi-threaded worker pool, removing 20–80ms of per-frame inference latency from the detection hot path.",
      "Moved similarity search out of application code and into PostgreSQL with pgvector HNSW and PostGIS queries.",
    ],
  },
  {
    slug: "peekgate",
    name: "Peekgate",
    oneLiner:
      "No-login live-browser product streaming sandboxed Chromium and Firefox over WebRTC.",
    tier: "flagship",
    headline: "720p, 3.3ms decode, 0 loss",
    tags: ["Astro", "React", "Fastify", "Drizzle", "WebRTC", "gVisor", "Cloudflare"],
    bullets: [
      "Architected a clean-architecture pnpm monorepo (web, API, node-agent, screenshot worker) streaming sandboxed browsers at 720p with 3.3ms client decode, 0 packet loss and a 13s cold start.",
      "Isolated every session in a fail-closed gVisor container (non-root, all capabilities dropped, seccomp, read-only rootfs, CPU/memory/PID limits) with a 5-minute TTL and orphan reaper.",
      "Built a host egress firewall blocking cloud metadata, private ranges and abuse ports with per-session connection and bandwidth caps, proven by a 10-test Docker end-to-end suite.",
      "Secured access and billing with device-bound HMAC tokens, Turnstile, per-IP limits, idempotent signed webhooks and an SSRF-safe screenshot worker.",
    ],
  },
  {
    slug: "cardeed",
    name: "Cardeed",
    oneLiner:
      "Car rental marketplace with four user roles, PCI-conscious payments and event-driven reliability.",
    tier: "strong",
    headline: "40% faster onboarding",
    tags: ["Laravel", "React", "TypeScript", "Stripe Connect", "Reverb", "MySQL"],
    link: "https://cardeed.com",
    bullets: [
      "Built a background-verification risk microservice with Checkr Trust identity verification and a custom risk-assessment algorithm, cutting customer onboarding time 40%.",
      "Delivered runtime-configurable RBAC across 4 roles (customer, host, branch manager, super admin) with no hardcoded access rules.",
      "Built a PCI-conscious payment pipeline (3D Secure, Stripe wallet, Stripe Connect host payouts, coupon engine) with dedicated end-to-end coverage for every money-movement path.",
      "Cut batch image processing from 6–10s to 3–4s, lifted dashboard performance 60% with redesigned caching and cut deploy time 33%.",
    ],
  },
  {
    slug: "staydeed",
    name: "Staydeed",
    oneLiner:
      "Multi-tenant hotel management platform with real-time OTA sync and a full booking-to-payment funnel.",
    tier: "strong",
    headline: "Real-time OTA sync",
    tags: ["Laravel 12", "React 19", "TypeScript", "Stripe", "Aiosell"],
    bullets: [
      "Engineered a multi-tenant platform supporting multiple properties under one account with isolated, soft-deletable data per property.",
      "Automated OTA channel sync via a queue-driven Aiosell integration pushing rate, inventory and restriction updates and ingesting reservation webhooks, eliminating manual double-entry.",
      "Delivered a guest booking funnel (search, availability, multi-room checkout, Stripe payment, PDF invoice) in a single-page checkout.",
      "Enforced least-privilege access with Spatie RBAC and Google 2FA across front-desk, manager and admin roles.",
    ],
  },
  {
    slug: "technova",
    name: "Technova",
    oneLiner:
      "Content platform with a nightly distributed scraping pipeline and hand-built SSR infrastructure.",
    tier: "strong",
    headline: "Crash-safe nightly pipeline",
    tags: ["Node.js", "Express", "React", "SSR", "Workbox"],
    bullets: [
      "Built a self-healing cron orchestrator with crash-safe, page-level resume so a mid-run failure never means starting over, plus an auto-scaler that throttles scraper concurrency on live CPU and memory load.",
      "Hand-built a Node/Express SSR server hydrating React with XSS-safe serialized state, a self-invalidating cache and a circuit breaker that falls back to client-side rendering.",
      "Designed a production API gateway with authentication, security headers and tiered rate limiting.",
      "Achieved idempotent nightly ingestion and shipped a role-gated admin CMS, real-time ops dashboard and a Workbox PWA with offline fallback.",
    ],
  },
  {
    slug: "va-business-platform",
    name: "VA Business Platform",
    oneLiner:
      "Three-role SaaS connecting U.S. clients with Indian virtual assistants, with tiered subscription billing.",
    tier: "strong",
    headline: "4-tier Stripe billing",
    tags: ["Next.js 16", "React 19", "Prisma 7", "Stripe", "Docker"],
    bullets: [
      "Architected a Client / Assistant / Admin SaaS and documented every major architecture decision to keep the domain model auditable as the team grew.",
      "Implemented Stripe billing across four tiers with prorated hour carry-forward, hour-budget expiry and pending-hours holds.",
      "Built dedicated-assistant auto-routing that replaced manual admin matching.",
      "Shipped on a fully containerized stack with automated CI/CD deploying to production.",
    ],
  },
  {
    slug: "attendance-manager",
    name: "Attendance Manager",
    oneLiner:
      "NFC and face-detection staff attendance with a real-time dashboard and an offline-first Expo mobile app.",
    tier: "strong",
    headline: "~30s to sub-second updates",
    tags: ["React", "Node.js", "WebSocket", "Redis", "Expo", "NFC"],
    link: "https://attendance.bytebuilders.co.in",
    bullets: [
      "Replaced polling with WebSocket broadcasting, cutting dashboard update latency from ~30 seconds to sub-second.",
      "Moved salary-slip, push-notification and face-matching jobs to a Redis queue, cutting job latency ~70%.",
      "Engineered an offline-first mobile check-in flow with local persistence and background sync for face, NFC and geofenced scans.",
      "Lifted crash-free sessions to 99.5% and cut issue-detection time from days to minutes with end-to-end crash monitoring and a test-gated deploy pipeline.",
    ],
  },
  {
    slug: "update-server",
    name: "Self-Hosted Update Server",
    oneLiner:
      "Private release and auto-update service replacing GitHub Releases, with delta updates and audit logging.",
    tier: "strong",
    headline: "Delta updates, SHA-512 verified",
    tags: ["Node.js", "HTTP range streaming", "SHA-512", "CI/CD"],
    bullets: [
      "Shipped delta updates over HTTP byte-range streaming with SHA-512 verification, so users download only changed blocks.",
      "Designed per-client device tokens with revocation, full audit logging and server-invalidated admin sessions.",
      "Built a release dashboard with live upload progress, version history and revision-based replacement, deployed automatically on every push.",
    ],
  },
  {
    slug: "walkabout",
    name: "Walkabout",
    oneLiner:
      "Real-time chat and scheduling for a pet-care service, with a custom calendar-packing algorithm.",
    tier: "strong",
    headline: "Calendar load 5–7s to 1–2s",
    tags: ["React Native", "WebSocket", "Node.js"],
    bullets: [
      "Moved calendar-grid packing for multi-day appointments server-side and cached it, cutting load time from 5–7s to 1–2s.",
      "Built real-time chat on a self-hosted WebSocket server with push delivery across direct, staff and group channels.",
      "Designed a scheduling engine with per-service capacity limits, booking cutoffs and recurring appointments to prevent overbooking.",
    ],
  },
  {
    slug: "cruizeo",
    name: "Cruizeo",
    oneLiner:
      "White-label multi-tenant car rental SaaS with 6 payment gateways and live GPS tracking.",
    tier: "strong",
    headline: "6 payment gateways",
    tags: ["Laravel", "React", "Google Maps", "OpenStreetMap"],
    link: "https://cruizeo.com",
    bullets: [
      "Built isolated per-host customer bases via unique registration links.",
      "Integrated 6 gateways (Stripe, PayPal, Ezidebit, Square, Afterpay, Eway) for one-time and recurring billing.",
      "Shipped live GPS and odometer tracking across Google Maps and OpenStreetMap, with SOS, overspeed, low-fuel and sharp-turn alerts.",
    ],
  },
  {
    slug: "initrix",
    name: "Initrix",
    oneLiner:
      "Rust/Tauri desktop utility unifying Linux startup management (XDG autostart and systemd) in one dashboard.",
    tier: "strong",
    headline: "No root required",
    tags: ["Rust", "Tauri", "Tokio", "React", "TypeScript"],
    bullets: [
      "Designed a deduplication layer reconciling systemd units against XDG .desktop entries so a process never launches twice at boot.",
      "Implemented a non-destructive toggle engine using config overrides, with privilege escalation limited to system-scope writes.",
      "Engineered a Tokio-based async monitor tracking live CPU and memory per startup item without blocking the UI.",
      "Built a Smart Uninstaller that fuzzy-matches leftover RPM and Flatpak residue to reclaim disk space in one click.",
    ],
  },
  {
    slug: "omkarinfra",
    name: "OmkarInfra",
    oneLiner: "Multi-tenant quarry ERP/CRM automating sales, dispatch, delivery and accounts.",
    tier: "supporting",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    bullets: [
      "Cut invoice turnaround to under 24 hours and overdue payments 25% with automated dispatch-to-invoice workflows and centralized RBAC.",
    ],
  },
  {
    slug: "quarry-accounting",
    name: "Quarry Accounting System",
    oneLiner: "Ledger, partner-balance and production reporting system for stone quarries.",
    tier: "supporting",
    tags: ["OCR", "Reporting"],
    bullets: [
      "Built income, expense, sales and purchase ledgers with partner and shareholder balances, and OCR capture of truck plates and weight-machine data.",
    ],
  },
  {
    slug: "luchila",
    name: "Luchila",
    oneLiner: "Ecommerce storefront on FleetCart CMS with end-to-end product video upload.",
    tier: "supporting",
    tags: ["Laravel", "FleetCart"],
    bullets: ["Delivered modular catalog and storefront customizations on FleetCart."],
  },
  {
    slug: "rayos-radiology",
    name: "Rayos Radiology",
    oneLiner: "Doctor-facing DICOM scan viewer with appointment management.",
    tier: "supporting",
    tags: ["Laravel", "Filament", "DICOM"],
    link: "https://rayosradiology.com",
    bullets: [
      "Integrated an open-source DICOM viewer API into an interface for doctors to view and analyze medical scans, plus patient and doctor appointments.",
    ],
  },
];

export const OPENSOURCE: Project[] = [
  {
    slug: "laravel-wayfinder",
    name: "laravel/wayfinder",
    oneLiner: "Official Laravel route-generation package.",
    tier: "supporting",
    tags: ["Laravel", "TypeScript"],
    github_link: "https://github.com/laravel/wayfinder",
    bullets: [
      "Added fully type-safe current-route detection with auto-suggestions.",
      "Fixed multi-level nested query-parameter resolution.",
      "Prevented route export name conflicts using hash-based suffixing.",
    ],
  },
  {
    slug: "laravel-react-starter-kit",
    name: "laravel/react-starter-kit",
    oneLiner: "Official Laravel + React starter kit.",
    tier: "supporting",
    tags: ["Laravel", "React"],
    github_link: "https://github.com/laravel/react-starter-kit",
    bullets: [
      "Resolved theme-switching inconsistency by introducing resolvedAppearance so components reflect theme updates immediately.",
      "Refactored codebase structure for clarity and performance.",
    ],
  },
];
