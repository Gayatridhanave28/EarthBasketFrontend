import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
    FaUserCircle,
    FaEnvelope,
    FaUserTag,
    FaIdBadge,
    FaEdit,
    FaRegCopy,
    FaCheck,
    FaRedo,
} from "react-icons/fa";

import "../css/Profile.css";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copiedField, setCopiedField] = useState(null);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        loadProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadProfile = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/user/profile/${user.userId}`
            );

            setProfile(response.data);
        } catch (err) {
            console.log(err);
            setError("Unable to load profile.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = async (field, value) => {
        try {
            await navigator.clipboard.writeText(String(value));
            setCopiedField(field);
            setTimeout(() => setCopiedField(null), 1800);
        } catch {
            // Clipboard not available - fail silently
        }
    };

    if (loading) {
        return (
            <div className="profile-container">
                <div className="profile-card is-loading">
                    <div className="skel skel-avatar" />
                    <div className="skel skel-line w-40 center" />
                    <div className="skel skel-line w-30 center" />

                    <div className="profile-body">
                        <div className="skel skel-row" />
                        <div className="skel skel-row" />
                        <div className="skel skel-row" />
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="profile-container">
                <div className="profile-card error-card">
                    <p className="profile-error">{error}</p>

                    <button
                        type="button"
                        className="retry-btn"
                        onClick={loadProfile}
                        aria-label="Retry loading profile"
                    >
                        <FaRedo aria-hidden="true" /> Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-container">
            <div className="profile-card">
                <div className="profile-header">
                    <span className="profile-icon-wrap">
                        <FaUserCircle className="profile-icon" aria-hidden="true" />
                    </span>

                    <h2>{profile.name}</h2>
                    <p>EarthBasket User</p>
                </div>

                <div className="profile-body">
                    <div className="profile-row" style={{ animationDelay: "0ms" }}>
                        <span className="row-icon-wrap">
                            <FaIdBadge className="row-icon" aria-hidden="true" />
                        </span>

                        <div className="row-text">
                            <span>User ID</span>
                            <h4>{profile.userId}</h4>
                        </div>

                        <button
                            type="button"
                            className="copy-btn"
                            onClick={() => handleCopy("userId", profile.userId)}
                            aria-label="Copy user ID"
                        >
                            {copiedField === "userId" ? (
                                <FaCheck aria-hidden="true" />
                            ) : (
                                <FaRegCopy aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <div className="profile-row" style={{ animationDelay: "70ms" }}>
                        <span className="row-icon-wrap">
                            <FaEnvelope className="row-icon" aria-hidden="true" />
                        </span>

                        <div className="row-text">
                            <span>Email</span>
                            <h4>{profile.email}</h4>
                        </div>

                        <button
                            type="button"
                            className="copy-btn"
                            onClick={() => handleCopy("email", profile.email)}
                            aria-label="Copy email"
                        >
                            {copiedField === "email" ? (
                                <FaCheck aria-hidden="true" />
                            ) : (
                                <FaRegCopy aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <div className="profile-row" style={{ animationDelay: "140ms" }}>
                        <span className="row-icon-wrap">
                            <FaUserTag className="row-icon" aria-hidden="true" />
                        </span>

                        <div className="row-text">
                            <span>Role</span>
                            <h4>{profile.role}</h4>
                        </div>
                    </div>
                </div>

                <Link to="/user/edit-profile" className="edit-profile-btn">
                    <FaEdit aria-hidden="true" /> Edit Profile
                </Link>
            </div>
        </div>
    );
}