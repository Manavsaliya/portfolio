export interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Python", "SQL"],
  },
  {
    label: "Backend",
    items: [
      "Laravel",
      "Node.js",
      "Fastify",
      "Express",
      "FastAPI",
      "Flask",
      "Swoole",
      "WebSocket/WebRTC",
      "REST APIs",
      "Prisma",
      "Drizzle",
      "Redis queues",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Inertia.js",
      "Astro",
      "Redux",
      "Tailwind CSS",
      "Electron",
      "React Native",
    ],
  },
  {
    label: "Databases",
    items: [
      "PostgreSQL",
      "TimescaleDB",
      "PostGIS",
      "pgvector",
      "MongoDB",
      "MySQL",
      "Redis",
      "SQLite",
    ],
  },
  {
    label: "AI/ML & Hardware",
    items: [
      "YOLO",
      "ONNX Runtime",
      "OpenCV",
      "DeepFace",
      "OCR",
      "Roboflow",
      "Raspberry Pi",
      "RFID/NFC",
      "ONVIF cameras",
      "Claude Code",
      "MCP",
    ],
  },
  {
    label: "DevOps & Quality",
    items: [
      "Docker",
      "gVisor",
      "iptables",
      "GitHub Actions CI/CD",
      "AWS",
      "Cloudflare",
      "Nginx",
      "Trivy",
      "Pest",
      "Vitest",
      "Playwright",
      "Stripe",
    ],
  },
];
