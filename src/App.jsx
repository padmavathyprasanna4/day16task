import { Navigate, Route, Routes } from "react-router-dom";
import { Navbar, NotFound, ProtectedPage, AboutCompany, AboutLayout, AboutTeam } from "./components/Task";
import Home from "./pages/Home";
import About from "./pages/About";

export default function App() {
  return (
    <>
      {/* 12) Reusable navbar */}
      <Navbar />

      <Routes>
        {/* 4) Basic routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about-main" element={<About />} />

        {/* 10) Nested routes under About */}
        <Route path="/about" element={<AboutLayout />}>
          <Route index element={<AboutTeam />} /> {/* default nested */}
          <Route path="team" element={<AboutTeam />} />
          <Route path="company" element={<AboutCompany />} />
        </Route>

        {/* 13) Protected page example */}
        <Route path="/protected" element={<ProtectedPage />} />

        {/* 7) Default route redirect to Home */}
        <Route path="/default" element={<Navigate to="/" replace />} />

        {/* 8) 404 page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
