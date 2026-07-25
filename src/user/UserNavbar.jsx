import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaShoppingCart,
  FaHeart,
  FaUserCircle,
  FaBoxOpen,
  FaSignOutAlt,
  FaSearch,
  FaBars,
  FaTimes
} from "react-icons/fa";

import "../css/UserNavbar.css";

export default function UserNavbar() {

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const Logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="user-navbar">

      {/* Logo */}
      <div className="user-logo">
        <FaLeaf className="logo-icon" />
        <span>EarthBasket </span>
      </div>

      <button
        className="hamburger-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`user-nav-collapse ${menuOpen ? "open" : ""}`}>

        <ul className="user-links">
          <li>
            <Link to="/user/home" onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="/user/products" onClick={closeMenu}>Products</Link>
          </li>
          <li>
            <Link to="/user/wishlist" onClick={closeMenu}>
              <FaHeart /> Wishlist
            </Link>
          </li>
          <li>
            <Link to="/user/cart" onClick={closeMenu}>
              <FaShoppingCart /> Cart
            </Link>
          </li>
          <li>
            <Link to="/user/orders" onClick={closeMenu}>
              <FaBoxOpen /> Orders
            </Link>
          </li>
        </ul>

        <div className="user-search">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search eco products..." />
        </div>

        <div className="user-right">
          <Link to="/user/profile" className="profiile-btn" onClick={closeMenu}>
            <FaUserCircle />
            Profile
          </Link>

          <button className="logoout-btn" onClick={() => { Logout(); closeMenu(); }}>
            <FaSignOutAlt />
            Logout
          </button>
        </div>

      </div>

    </nav>
  );
}