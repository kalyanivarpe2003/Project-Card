import { useState } from "react";
import { FaBars } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <FaBars />
      </div>

      <div className="logo">Coupon Code</div>

      <input
        type="text"
        placeholder="Search coupons..."
        className="search-bar"
      />

 
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>Home</li>
        <li>Categories</li>
        <li>Top Deals</li>
        <li>Stores</li>
        <li>Blog</li>
      </ul>

      <div className="auth-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;