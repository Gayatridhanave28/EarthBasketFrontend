import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
    FaShoppingCart,
    FaHeart,
    FaBoxOpen,
    FaLeaf,
    FaUserCircle,
    FaArrowRight,
} from "react-icons/fa";

import "../css/UserHome.css";

const DASHBOARD_CARDS = [
    
    {
        to: "/user/cart",
        icon: FaShoppingCart,
        title: "My Cart",
        description: "Manage your shopping cart.",
    },
    {
        to: "/user/wishlist",
        icon: FaHeart,
        title: "Wishlist",
        description: "Products you love.",
    },
    {
        to: "/user/orders",
        icon: FaBoxOpen,
        title: "Orders",
        description: "Track your purchases.",
    },
    {
        to: "/user/profile",
        icon: FaUserCircle,
        title: "Profile",
        description: "Manage your account.",
    },
];

function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

export default function UserHome() {
    const greeting = useMemo(getTimeGreeting, []);

    return (
        <div className="user-home">
            {/* Welcome Section */}
            <section className="welcome-section">
                <div className="welcome-left">
                    <span className="time-greeting">{greeting}</span>

                    <h1>
                        Welcome Back <span className="wave">👋</span>
                    </h1>

                    <p>
                        Continue shopping eco-friendly products and make the world
                        greener.
                    </p>

                    <Link to="/user/products" className="shop-btn">
                        Shop Now <FaArrowRight aria-hidden="true" />
                    </Link>
                </div>

                <div className="welcome-right">
                    <FaLeaf className="welcome-icon" aria-hidden="true" />
                </div>
            </section>

            {/* Dashboard Cards */}
            <section className="dashboard-cards">
                {DASHBOARD_CARDS.map((card, i) => {
                    const Icon = card.icon;
                    return (
                        <Link
                            to={card.to}
                            className="dashboard-card"
                            style={{ animationDelay: `${i * 70}ms` }}
                            key={card.to}
                        >
                            <span className="card-icon-wrap">
                                <Icon className="card-icon" aria-hidden="true" />
                            </span>

                            <h3>{card.title}</h3>
                            <p>{card.description}</p>

                            <span className="card-arrow">
                                <FaArrowRight aria-hidden="true" />
                            </span>
                        </Link>
                    );
                })}
            </section>

            {/* Eco Quote */}
            <section className="eco-message">
                <FaLeaf className="eco-leaf" aria-hidden="true" />

                <h2>🌍 Every Eco Purchase Makes a Difference</h2>

                <p>
                    Thank you for choosing sustainable products. Together we can
                    reduce plastic waste and build a greener future.
                </p>
            </section>
        </div>
    );
}