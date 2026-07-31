import { Link } from "@tanstack/react-router";

export function Navbar() {
  return (
    <header className="fmp-navbar">
      <div className="fmp-container fmp-navbar-inner">
        <Link to="/" className="fmp-logo">
          <span className="fmp-logo-mark">FP</span>
          <span>
            Find<strong>MyProf</strong>
          </span>
        </Link>
        <nav className="fmp-nav-links">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "fmp-active" }}>
            Home
          </Link>
          <Link to="/faculty" activeProps={{ className: "fmp-active" }}>
            Faculty
          </Link>
          <Link to="/faculty" className="fmp-btn fmp-btn-primary fmp-btn-sm">
            Find a Professor
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
