import React from "react";
import { Link } from "react-router-dom";
import "../css/Categories.css";
import {
  FaUtensils,
  FaPumpSoap,
  FaSpa,
  FaBoxOpen,
  FaSeedling,
} from "react-icons/fa";



function Categories() {
  const categories = [
    {
      name: "Kitchen",
      icon: <FaUtensils />,
      path: "/products/kitchen",
      color: "#FFF4E5",
    },
    {
      name: "Cleaning",
      icon: <FaPumpSoap />,
      path: "/products/cleaning",
      color: "#E8F9FF",
    },
    {
      name: "Personal Care",
      icon: <FaSpa />,
      path: "/products/personal-care",
      color: "#FFF0F6",
    },
    {
      name: "Storage",
      icon: <FaBoxOpen />,
      path: "/products/storage",
      color: "#F3F6FF",
    },
    {
      name: "Garden",
      icon: <FaSeedling />,
      path: "/products/garden",
      color: "#ECFFF1",
    },
  ];

  return (
    <section className="categories">

      <h2>Shop By Category</h2>

      <p>
        Choose sustainable products for every corner of your home.
      </p>

      <div className="category-container">

        {categories.map((category, index) => (

          <Link
            to={category.path}
            key={index}
            className="category-card"
            style={{ background: category.color }}
          >

            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>

          </Link>

        ))}

      </div>

    </section>
  );
}

export default Categories;