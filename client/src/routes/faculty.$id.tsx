import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import AvailabilityBadge from "../components/AvailabilityBadge";
import LoadingSpinner from "../components/LoadingSpinner";
import CommonSlots, { type Slot } from "../components/CommonSlots";
import { type Professor } from "../components/FacultyCard";
// @ts-expect-error -- plain JS service module
import { getProfessor, getCommonFreeSlots } from "../services/api";

export const Route = createFileRoute("/faculty/$id")({
  head: () => ({
    meta: [
      { title: "Professor Details — FindMyProf" },
      {
        name: "description",
        content: "View a professor's cabin, live availability and shared free slots.",
      },
      { property: "og:title", content: "Professor Details — FindMyProf" },
      {
        property: "og:description",
        content: "View a professor's cabin, live availability and shared free slots.",
      },
    ],
  }),
  component: ProfessorDetails,
});

function ProfessorDetails() {
  const { id } = Route.useParams();
  const [professor, setProfessor] = useState<Professor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProfessor(id)
      .then((data: Professor) => {
        if (!active) return;
        setProfessor(data);
        setError("");
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Could not load professor.");
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  async function handleFindSlots() {
    setSlotsLoading(true);
    setSlotsError("");
    try {
      const data = await getCommonFreeSlots(id);
      const list: Slot[] = Array.isArray(data) ? data : (data?.slots ?? []);
      setSlots(list);
    } catch (err) {
      setSlots(null);
      setSlotsError(err instanceof Error ? err.message : "Could not fetch common free slots.");
    } finally {
      setSlotsLoading(false);
    }
  }

  const cabin = professor?.cabinNumber ?? professor?.cabin ?? "—";

  return (
    <div className="fmp-app">
      <Navbar />
      <main className="fmp-container fmp-section">
        <Link to="/faculty" className="fmp-back">
          ← Back to faculty
        </Link>

        {loading ? <LoadingSpinner label="Loading professor..." /> : null}
        {!loading && error ? <p className="fmp-error-text">{error}</p> : null}

        {!loading && !error && professor ? (
          <>
            <section className="fmp-card fmp-profile">
              <div className="fmp-profile-head">
                <h1 className="fmp-page-title">{professor.name ?? "Unnamed Professor"}</h1>
                <AvailabilityBadge status={professor.status} />
              </div>
              <dl className="fmp-meta fmp-meta-wide">
                <div>
                  <dt>Department</dt>
                  <dd>{professor.department ?? "—"}</dd>
                </div>
                <div>
                  <dt>Cabin number</dt>
                  <dd>{cabin}</dd>
                </div>
                <div>
                  <dt>Available until</dt>
                  <dd>{professor.availableUntil ?? "—"}</dd>
                </div>
              </dl>
              <button
                type="button"
                className="fmp-btn fmp-btn-primary fmp-btn-lg"
                onClick={handleFindSlots}
                disabled={slotsLoading}
              >
                {slotsLoading ? "Matching schedules..." : "Find Common Free Slot"}
              </button>
            </section>

            <section className="fmp-section">
              <h2 className="fmp-section-title">Common Free Slots</h2>
              {slotsLoading ? <LoadingSpinner label="Comparing schedules..." /> : null}
              {!slotsLoading && slotsError ? <p className="fmp-error-text">{slotsError}</p> : null}
              {!slotsLoading && !slotsError && slots ? <CommonSlots slots={slots} /> : null}
              {!slotsLoading && !slotsError && !slots ? (
                <p className="fmp-muted">
                  Select “Find Common Free Slot” to compare your schedule with this professor.
                </p>
              ) : null}
            </section>
          </>
        ) : null}
      </main>
      <footer className="fmp-footer">
        <div className="fmp-container">FindMyProf · Built for students</div>
      </footer>
    </div>
  );
}
