import { Link } from "@tanstack/react-router";
import AvailabilityBadge from "./AvailabilityBadge";

export type Professor = {
  id: string | number;
  name?: string;
  department?: string;
  cabin?: string;
  cabinNumber?: string;
  status?: string;
  availableUntil?: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function FacultyCard({ professor }: { professor: Professor }) {
  const name = professor.name ?? "Unnamed Professor";
  const cabin = professor.cabinNumber ?? professor.cabin ?? "—";

  return (
    <article className="fmp-card fmp-faculty-card">
      <div className="fmp-faculty-head">
        <div className="fmp-avatar">{initials(name) || "P"}</div>
        <div>
          <h3 className="fmp-card-title">{name}</h3>
          <p className="fmp-muted">{professor.department ?? "Department not listed"}</p>
        </div>
      </div>

      <dl className="fmp-meta">
        <div>
          <dt>Cabin</dt>
          <dd>{cabin}</dd>
        </div>
        <div>
          <dt>Available until</dt>
          <dd>{professor.availableUntil ?? "—"}</dd>
        </div>
      </dl>

      <div className="fmp-card-footer">
        <AvailabilityBadge status={professor.status} />
        <Link
          to="/faculty/$id"
          params={{ id: String(professor.id) }}
          className="fmp-btn fmp-btn-primary fmp-btn-sm"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

export default FacultyCard;
