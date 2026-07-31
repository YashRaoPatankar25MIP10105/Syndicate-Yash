export type Slot = {
  day?: string;
  start?: string;
  end?: string;
};

const DAY_ORDER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export function CommonSlots({ slots }: { slots: Slot[] }) {
  if (!slots.length) {
    return <p className="fmp-empty">No common free slots found.</p>;
  }

  const grouped = new Map<string, Slot[]>();
  for (const slot of slots) {
    const day = slot.day ?? "Other";
    grouped.set(day, [...(grouped.get(day) ?? []), slot]);
  }

  const days = [...grouped.keys()].sort(
    (a, b) => DAY_ORDER.indexOf(a.toLowerCase()) - DAY_ORDER.indexOf(b.toLowerCase()),
  );

  return (
    <div className="fmp-slot-grid">
      {days.map((day) => (
        <div key={day} className="fmp-card fmp-slot-card">
          <h4 className="fmp-slot-day">{day}</h4>
          <ul className="fmp-slot-list">
            {(grouped.get(day) ?? []).map((slot, index) => (
              <li key={`${day}-${index}`}>
                {slot.start ?? "—"} – {slot.end ?? "—"}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default CommonSlots;
