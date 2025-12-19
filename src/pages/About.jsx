import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="page">
      <h2>About (Main)</h2>
      <p className="muted">
        This is the About main page. Nested routes are under <b>/about/team</b> and{" "}
        <b>/about/company</b>.
      </p>

      <p>
        Try:
        {" "}
        <Link to="/about/team">/about/team</Link>
        {" "}
        and
        {" "}
        <Link to="/about/company">/about/company</Link>
      </p>
    </div>
  );
}
