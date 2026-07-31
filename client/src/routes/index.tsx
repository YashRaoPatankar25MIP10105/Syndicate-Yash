import { createFileRoute, Link } from "@tanstack/react-router";
import Navbar from "../components/Navbar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FindMyProf — Find Your Professor Instantly" },
      {
        name: "description",
        content:
          "Find professors on campus, check live availability, and discover common free slots in seconds.",
      },
      { property: "og:title", content: "FindMyProf — Find Your Professor Instantly" },
      {
        property: "og:description",
        content: "Compare schedules and discover common free slots in seconds.",
      },
    ],
  }),
  component: Home,
});

const FEATURES = [
  {
    title: "Fast Search",
    text: "Search any professor by name, department or cabin and get results instantly.",
  },
  {
    title: "Schedule Matching",
    text: "Compare your timetable with a professor's to find overlapping free time.",
  },
  {
    title: "Live Availability",
    text: "See who is free right now and until when, before walking across campus.",
  },
];

function Home() {
  return (
    <div className="fmp-app">
      <Navbar />
      <main>
        <section className="fmp-hero">
          <div className="fmp-container">
            <span className="fmp-tag">Campus productivity</span>
            <h1 className="fmp-hero-title">Find Your Professor Instantly</h1>
            <p className="fmp-hero-sub">
              Compare schedules and discover common free slots in seconds.
            </p>
            <Link to="/faculty" className="fmp-btn fmp-btn-primary fmp-btn-lg">
              Find a Professor
            </Link>
          </div>
        </section>

        <section className="fmp-container fmp-section">
          <div className="fmp-feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="fmp-card fmp-feature-card">
                <h3 className="fmp-card-title">{feature.title}</h3>
                <p className="fmp-muted">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="fmp-footer">
        <div className="fmp-container">FindMyProf · Built for students</div>
      </footer>
    </div>
  );
}
