import React, { useState } from "react";
import { FaLeaf, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "../css/GuestNavbar.css";

export default function GuestNavbar() {

  const [keyword, setKeyword] = useState("");

  const navigate = useNavigate();

  const handleSearch = () => {

    if (keyword.trim() !== "") {

      navigate(`/products?search=${keyword}`);

    }

  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      handleSearch();

    }

  };

  return (

    <nav className="guest-navbar">

      <div className="logo">

        <FaLeaf className="logo-icon" />

        <span>EarthBasket</span>

      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li className="dropdown">

          <span>Products</span>

          <ul className="dropdown-menu">

            <li>
              <Link to="/products/kitchen">Kitchen</Link>
            </li>

            <li>
              <Link to="/products/cleaning">Cleaning</Link>
            </li>

            <li>
              <Link to="/products/personal-care">Personal Care</Link>
            </li>

            <li>
              <Link to="/products/storage">Storage</Link>
            </li>

            <li>
              <Link to="/products/garden">Garden</Link>
            </li>

          </ul>

        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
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

        <Link to="/register" className="register-btn">
          Register
        </Link>

        <Link to="/login" className="login-btn">
          Login
        </Link>

      </div>

    </nav>

  );

}