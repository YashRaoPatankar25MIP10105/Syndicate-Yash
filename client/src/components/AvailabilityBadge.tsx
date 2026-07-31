type Props = {
  status?: string;
};

export function AvailabilityBadge({ status }: Props) {
  const value = (status ?? "Unknown").toString();
  const normalized = value.toLowerCase();
  const tone = normalized.includes("available")
    ? "available"
    : normalized.includes("busy") || normalized.includes("class")
      ? "busy"
      : "unknown";

  return (
    <span className={`fmp-badge fmp-badge-${tone}`}>
      <span className="fmp-dot" />
      {value}
    </span>
  );
}

export default AvailabilityBadge;
