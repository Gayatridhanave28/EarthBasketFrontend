import React from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}

        <div className="footer-column">

          <div className="footer-logo">
            <FaLeaf className="leaf-icon" />
            <h2>EarthBasket</h2>
          </div>

          <p>
            EarthBasket provides sustainable, eco-friendly household products
            designed to make your lifestyle greener while protecting our
            environment.
          </p>

          <div className="social-icons">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>

            <li><Link to="/">Home</Link></li>

            <li><Link to="/products">Products</Link></li>

            <li><Link to="/about">About</Link></li>

            <li><Link to="/contact">Contact</Link></li>

            <li><Link to="/login">Login</Link></li>

          </ul>

        </div>

        {/* Categories */}

        <div className="footer-column">

          <h3>Categories</h3>

          <ul>

            <li><Link to="/products/kitchen">Kitchen</Link></li>

            <li><Link to="/products/cleaning">Cleaning</Link></li>

            <li><Link to="/products/personal-care">Personal Care</Link></li>

            <li><Link to="/products/storage">Storage</Link></li>

            <li><Link to="/products/garden">Garden</Link></li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact Us</h3>

          <p>
            <FaMapMarkerAlt className="footer-icon" />
            Pune, Maharashtra
          </p>

          <p>
            <FaPhoneAlt className="footer-icon" />
            +91 9876543210
          </p>

          <p>
            <FaEnvelope className="footer-icon" />
            support@earthbasket.com
          </p>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        © 2026 EarthBasket. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;