import React, { useState } from "react";
import { FaLeaf, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "../css/GuestNavbar.css";

export default function GuestNavbar() {

  const [keyword, setKeyword] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleSearch = () => {
    if (keyword.trim() !== "") {
      navigate(`/products?search=${keyword}`);
      setMenuOpen(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="guest-navbar">

      <div className="logo">
        <FaLeaf className="logo-icon" />
        <span>EarthBasket</span>
      </div>

      <button
        className="hamburger-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`nav-collapse ${menuOpen ? "open" : ""}`}>

        <ul className="nav-links">
          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>

          <li className="dropdown">
            <span>Products</span>
            <ul className="dropdown-menu">
              <li><Link to="/products/kitchen" onClick={closeMenu}>Kitchen</Link></li>
              <li><Link to="/products/cleaning" onClick={closeMenu}>Cleaning</Link></li>
              <li><Link to="/products/personal-care" onClick={closeMenu}>Personal Care</Link></li>
              <li><Link to="/products/storage" onClick={closeMenu}>Storage</Link></li>
              <li><Link to="/products/garden" onClick={closeMenu}>Garden</Link></li>
            </ul>
          </li>

          <li>
            <Link to="/about" onClick={closeMenu}>About</Link>
          </li>

          <li>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
          </li>
        </ul>

        <div className="search-boox">
          <FaSearch
            className="search-icon"
            onClick={handleSearch}
            style={{ cursor: "pointer" }}
          />
          <input
            type="text"
            placeholder="Search eco products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="nav-buttons">
          <Link to="/register" className="register-btn" onClick={closeMenu}>
            Register
          </Link>
          <Link to="/login" className="login-btn" onClick={closeMenu}>
            Login
          </Link>
        </div>

      </div>

    </nav>
  );
}