import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

import { FavoritesProvider } from "./context/FavoritesContext";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <div className="app-container">
          <nav className="navbar">
            <div className="navbar-content">
              <Link to="/" className="navbar-brand">
                <span className="brand-icon">🎬</span>
                <span className="brand-name">CineStream</span>
              </Link>
              <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/favorites">  Favorites</NavLink>
              </div>
            </div>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`nav-link ${isActive ? "active" : ""}`}>
      {children}
    </Link>
  );
}

export default App;