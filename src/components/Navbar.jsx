
import { Link, useLocation } from "react-router-dom";
import { Layers, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">
          <Layers size={21} />
        </span>
        <span>brief<span className="brand-light">ready</span></span>
      </Link>

      <div className="nav-links">
        {isHome ? (
          <>
            <a href="#about">About</a>
            <a href="#how-it-works">How it works</a>
            <a href="#help">Help</a>
          </>
        ) : (
          <Link to="/">Home</Link>
        )}
      </div>

      <Link to="/input" className="nav-cta">
        Get started <ArrowUpRight size={16} />
      </Link>
    </nav>
  );
}
