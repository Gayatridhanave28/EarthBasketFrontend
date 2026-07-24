import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaShoppingCart,
  FaHeart,
  FaUserCircle,
  FaBoxOpen,
  FaSignOutAlt,
  FaSearch
} from "react-icons/fa";

import "../css/UserNavbar.css";

export default function UserNavbar() {

  const navigate = useNavigate();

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

      {/* Navigation */}
      <ul className="user-links">

        <li>
          <Link to="/user/home">Home</Link>
        </li>

        <li>
          <Link to="/user/products">Products</Link>
        </li>

        <li>
          <Link to="/user/wishlist">
            <FaHeart /> Wishlist
          </Link>
        </li>

        <li>
          <Link to="/user/cart">
            <FaShoppingCart /> Cart
          </Link>
        </li>

        <li>
          <Link to="/user/orders">
            <FaBoxOpen /> Orders
          </Link>
        </li>

      </ul>

      {/* Search */}
      <div className="user-search">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search eco products..."
        />

      </div>

      {/* Right Side */}
      <div className="user-right">

        <Link to="/user/profile" className="profiile-btn">
          <FaUserCircle />
          Profile
        </Link>

        <button className="logoout-btn" onClick={Logout}>
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </nav>
  );
}