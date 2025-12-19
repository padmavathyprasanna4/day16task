import { Link, NavLink, Outlet, Route, Routes, useNavigate } from "react-router-dom";
import "./Task.css";



/* -------------------------- 12) Reusable Navbar -------------------------- */
export function Navbar() {
  return (
    <header className="navWrap">
      <div className="navInner">
        <div className="brand">React Router Tasks</div>

        <nav className="navLinks">
          {/* 9) Active link styling with NavLink */}
          {/* 6) Exact path usage: in v6 use "end" to match exact "/" */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? "link active" : "link")}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? "link active" : "link")}>
            About
          </NavLink>

          <NavLink
            to="/protected"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Protected
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

/* --------------------- 8) NotFound (404) Component ---------------------- */
export function NotFound() {
  return (
    <div className="page">
      <h2>404 - Not Found</h2>
      <p>The page you requested does not exist.</p>
      <Link className="btnLink" to="/">
        Go Home
      </Link>
    </div>
  );
}

/* ------------------ 13) Protected Page (Static Check) ------------------- */
export function ProtectedPage() {
  // Static boolean (no real auth)
  const isLoggedIn = false;

  return (
    <div className="page">
      <h2>Protected Page</h2>
      {isLoggedIn ? (
        <p>Welcome! You have access.</p>
      ) : (
        <div className="denyBox">
          <p className="denyTitle">Access Denied</p>
          <p className="muted">
            You are not logged in. (Static example—no authentication used.)
          </p>
          <Link className="btnLink" to="/">
            Back to Home
          </Link>
        </div>
      )}
    </div>
  );
}

/* --------------------- 10) Nested Routes under About -------------------- */
export function AboutLayout() {
  return (
    <div className="page">
      <h2>About</h2>
      <p>This About page has nested routes.</p>

      <div className="nestedNav">
        <NavLink
          to="team"
          className={({ isActive }) => (isActive ? "chip activeChip" : "chip")}
        >
          Team
        </NavLink>
        <NavLink
          to="company"
          className={({ isActive }) => (isActive ? "chip activeChip" : "chip")}
        >
          Company
        </NavLink>
      </div>

      <div className="nestedBox">
        <Outlet />
      </div>
    </div>
  );
}

export function AboutTeam() {
  return (
    <div>
      <h3 className="h3">Team</h3>
      <p className="muted">Nested route: /about/team</p>
    </div>
  );
}

export function AboutCompany() {
  return (
    <div>
      <h3 className="h3">Company</h3>
      <p className="muted">Nested route: /about/company</p>
    </div>
  );
}

/* ---------------------- 1) Explanation + Demo Panel --------------------- */
export default function Task() {
  // 11) Programmatic navigation
  const navigate = useNavigate();

  return (
    <div className="taskWrap">
      <section className="card">
        <h1 className="title">React Router Tasks (1–13)</h1>

        {/* 1) Intro Explanation */}
        <div className="block">
          <h3 className="h3">1) What is React Router?</h3>
          <p className="text">
            <b>React Router</b> is a library that lets you create navigation and multiple pages
            (routes) in a React app without reloading the browser. It helps build Single Page
            Applications (SPA) where the URL changes and different components show based on the route.
          </p>
        </div>

        {/* 2) Install */}
        <div className="block">
          <h3 className="h3">2) Install React Router</h3>
          <pre className="code">npm install react-router-dom</pre>
        </div>

        {/* 5) Link navigation + 11) navigate */}
        <div className="block">
          <h3 className="h3">5) Navigation with Link</h3>
          <p className="text">
            Use <code>{"<Link>"}</code> for navigation:
          </p>
          <div className="row">
            <Link className="btnLink" to="/">
              Go Home
            </Link>
            <Link className="btnLink" to="/about">
              Go About
            </Link>
            <Link className="btnLink" to="/random-page">
              Try 404
            </Link>
          </div>

          <h3 className="h3">11) Programmatic Navigation (useNavigate)</h3>
          <div className="row">
            <button className="btn" onClick={() => navigate("/about/team")}>
              Go to About → Team
            </button>
            <button className="btn" onClick={() => navigate("/")}>
              Go to Home
            </button>
          </div>
        </div>

        <div className="block">
          <h3 className="h3">Notes</h3>
          <ul className="list">
            <li>
              <b>3)</b> BrowserRouter is set in <code>main.jsx</code>.
            </li>
            <li>
              <b>6)</b> “Exact” in React Router v6 is done using <b>end</b> on NavLink/Route matching.
            </li>
            <li>
              <b>7)</b> Default redirect is set in <code>App.jsx</code> using <code>{"<Navigate />"}</code>.
            </li>
            <li>
              <b>8)</b> 404 route is set in <code>App.jsx</code> using <code>path="*"</code>.
            </li>
            <li>
              <b>10)</b> Nested routes are under About using <code>{"<Outlet />"}</code>.
            </li>
            <li>
              <b>13)</b> Protected page shows “Access Denied” when not logged in.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

