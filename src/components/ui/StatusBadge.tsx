/**
 * Status urządzenia w panelu i na liście obiektów. Kropka + etykieta —
 * status nigdy nie jest komunikowany samym kolorem.
 */

export type DeviceStatus = "online" | "offline" | "service" | "error";

const map: Record<DeviceStatus, { label: string; dot: string; text: string; bg: string }> = {
  online: { label: "Online", dot: "#38d245", text: "#16541b", bg: "#e0f8e3" },
  offline: { label: "Offline", dot: "#8a8a8a", text: "#373737", bg: "#f7f7f7" },
  service: { label: "Serwis", dot: "#ffd62b", text: "#836d11", bg: "#fff7d5" },
  error: { label: "Awaria", dot: "#f70000", text: "#c60000", bg: "#fedede" },
};

export default function StatusBadge({
  status,
  children,
}: {
  status: DeviceStatus;
  children?: string;
}) {
  const s = map[status];

  return (
    <span
      className="inline-flex items-center gap-2 px-2 py-1 text-sm font-semibold leading-5"
      style={{ color: s.text, backgroundColor: s.bg }}
    >
      <span aria-hidden className="size-2 rounded-full" style={{ backgroundColor: s.dot }} />
      {children ?? s.label}
    </span>
  );
}
