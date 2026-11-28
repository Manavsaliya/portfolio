export function formatDate(d: string): string {
  if (d === "current") return "Present";
  return new Date(`${d}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function duration(start: string, end: string): string {
  const s = new Date(`${start}T00:00:00`);
  const e = end === "current" ? new Date() : new Date(`${end}T00:00:00`);
  const total = Math.max(
    0,
    (e.getFullYear() - s.getFullYear()) * 12 + e.getMonth() - s.getMonth() + 1,
  );
  const y = Math.floor(total / 12);
  const m = total % 12;
  return y > 0 ? `${y}y ${m}mo` : `${m}mo`;
}
