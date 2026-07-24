import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
    FaUsers,
    FaBoxOpen,
    FaShoppingCart,
    FaRupeeSign,
} from "react-icons/fa";
import "../css/AdminHome.css";

const STAT_CARDS = [
    { key: "totalUsers", label: "Total Users", icon: FaUsers },
    { key: "totalProducts", label: "Total Products", icon: FaBoxOpen },
    { key: "totalOrders", label: "Total Orders", icon: FaShoppingCart },
    {
        key: "totalRevenue",
        label: "Total Revenue",
        icon: FaRupeeSign,
        prefix: "₹ ",
    },
];

export default function AdminHome() {
    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
    });

    const [displayValues, setDisplayValues] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
    });

    const frameRef = useRef(null);

    useEffect(() => {
        axios
            .get("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/admin/dashboard")
            .then((response) => {
                setDashboard(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    // Animate the stat numbers counting up whenever new data arrives
    useEffect(() => {
        const duration = 700;
        const start = performance.now();
        const from = { ...displayValues };

        if (frameRef.current) cancelAnimationFrame(frameRef.current);

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            const next = {};
            STAT_CARDS.forEach((stat) => {
                const target = Number(dashboard[stat.key]) || 0;
                const startVal = Number(from[stat.key]) || 0;
                next[stat.key] =
                    progress === 1
                        ? target
                        : Math.round(startVal + (target - startVal) * eased);
            });

            setDisplayValues(next);

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(step);
            }
        };

        frameRef.current = requestAnimationFrame(step);

        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dashboard]);

    return (
        <div className="admin-main">
            <div className="dashboard-header">
                <h1>Admin Dashboard</h1> <br></br>
                <p>Welcome to the EarthBasket Administration Panel</p><br></br>
            </div>

            <div className="dashboard-cards">
                {STAT_CARDS.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            className="dashboard-card"
                            style={{ animationDelay: `${i * 70}ms` }}
                            key={stat.key}
                        >
                            <span className="card-icon-wrap">
                                <Icon className="dashboard-icon" aria-hidden="true" />
                            </span>
                            <h3>{stat.label}</h3>
                            <h2>
                                {stat.prefix || ""}
                                {displayValues[stat.key]}
                            </h2>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}