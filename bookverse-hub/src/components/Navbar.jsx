import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [search, setSearch] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/home?search=${search}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/home" className="brand-link">
          <span className="brand-icon">📚</span>
          <h2 className="brand-title">BookVerse Hub</h2>
        </Link>
      </div>

      <div className="navbar-center">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search books, authors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
      </div>

      <div className="nav-links">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/comedy" className="nav-link">Comedy</Link>
        <Link to="/horror" className="nav-link">Horror</Link>
        <Link to="/thriller" className="nav-link">Thriller</Link>
        <Link to="/comics" className="nav-link">Comics</Link>
        <Link to="/chat" className="nav-link chat-link">💬 AI Chat</Link>
        {isLoggedIn ? (
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        ) : (
          <Link to="/" className="nav-link login-link">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
