import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaTachometerAlt,
  FaPlusCircle,
  FaBoxOpen,
  FaClipboardList,
  FaEnvelope,
  FaUserShield,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from "react-icons/fa";

import "../css/AdminNavbar.css";

export default function AdminNavbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const closeSidebar = () => setIsOpen(false);

  const links = [
    { to: "/admin/dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
    { to: "/admin/add-product", icon: <FaPlusCircle />, label: "Add Product" },
    { to: "/admin/products", icon: <FaBoxOpen />, label: "Products" },
    { to: "/admin/orders", icon: <FaClipboardList />, label: "Orders" },
    { to: "/admin/messages", icon: <FaEnvelope />, label: "Messages" },
    { to: "/admin/profile", icon: <FaUserShield />, label: "Profile" }
  ];

  return (
    <>
      {/* Mobile top bar */}
      <div className="admin-topbar">
        <div className="admin-logo">
          <FaLeaf className="logo-icon" />
          <span>EarthBasket Admin</span>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      <nav className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="admin-logo sidebar-logo">
          <FaLeaf className="logo-icon" />
          <span>EarthBasket Admin</span>
        </div>

        <ul className="admin-links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => (isActive ? "active-link" : "")}
                onClick={closeSidebar}
              >
                {link.icon}
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </>
  );
}