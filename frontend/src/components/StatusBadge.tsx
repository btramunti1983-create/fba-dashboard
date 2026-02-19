interface Props {
  status: string;
}

const statusColors: Record<string, { bg: string; text: string }> = {
  DELIVERED: { bg: "#D1FAE5", text: "#059669" },
  CHECKED_IN: { bg: "#D1FAE5", text: "#059669" },
  RECEIVING: { bg: "#EDE9FE", text: "#7C3AED" },
  IN_TRANSIT: { bg: "#E0F7FF", text: "#00A8E1" },
  SHIPPED: { bg: "#E0F2FE", text: "#1e88e5" },
  WORKING: { bg: "#F1F5F9", text: "#64748B" },
};

export default function StatusBadge({ status }: Props) {
  const colors = statusColors[status] || statusColors.WORKING;
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}
