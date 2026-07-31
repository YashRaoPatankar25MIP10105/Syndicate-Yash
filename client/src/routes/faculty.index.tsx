import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FacultyCard, { type Professor } from "../components/FacultyCard";
import LoadingSpinner from "../components/LoadingSpinner";
import OcrUploadCard from "../components/OcrUploadCard";
// @ts-expect-error -- plain JS service module
import { getFaculty } from "../services/api";

export const Route = createFileRoute("/faculty/")({
  head: () => ({
    meta: [
      { title: "Browse Faculty — FindMyProf" },
      {
        name: "description",
        content: "Search professors by name or department and check their live availability.",
      },
      { property: "og:title", content: "Browse Faculty — FindMyProf" },
      {
        property: "og:description",
        content: "Search professors by name or department and check their live availability.",
      },
    ],
  }),
  component: FacultyPage,
});

function FacultyPage() {
  const [faculty, setFaculty] = useState<Professor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getFaculty()
      .then((data: Professor[] | { faculty?: Professor[] }) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : (data?.faculty ?? []);
        setFaculty(list);
        setError("");
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Could not load faculty.");
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const departments = useMemo(
    () => [...new Set(faculty.map((p) => p.department).filter(Boolean) as string[])].sort(),
    [faculty],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faculty.filter((p) => {
      const matchesDept = !department || p.department === department;
      const haystack = [p.name, p.department, p.cabinNumber ?? p.cabin]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesDept && (!q || haystack.includes(q));
    });
  }, [faculty, query, department]);

  return (
    <div className="fmp-app">
      <Navbar />
      <main className="fmp-container fmp-section">
        <header className="fmp-page-head">
          <h1 className="fmp-page-title">Faculty Directory</h1>
          <p className="fmp-muted">Find a professor and check whether they are free right now.</p>
        </header>

        <SearchBar
          query={query}
          onQueryChange={setQuery}
          department={department}
          onDepartmentChange={setDepartment}
          departments={departments}
        />

        {loading ? <LoadingSpinner label="Loading faculty..." /> : null}
        {!loading && error ? <p className="fmp-error-text">{error}</p> : null}
        {!loading && !error && filtered.length === 0 ? (
          <p className="fmp-empty">No professors match your search.</p>
        ) : null}

        <div className="fmp-faculty-grid">
          {filtered.map((professor) => (
            <FacultyCard key={professor.id} professor={professor} />
          ))}
        </div>

        <div className="fmp-divider" />
        <OcrUploadCard />
      </main>
      <footer className="fmp-footer">
        <div className="fmp-container">FindMyProf · Built for students</div>
      </footer>
    </div>
  );
}
