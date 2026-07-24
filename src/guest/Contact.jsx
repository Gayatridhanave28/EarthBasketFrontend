import React, { useState, useEffect, useMemo } from "react";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaLeaf,
    FaSeedling,
    FaRegCopy,
    FaCheck,
} from "react-icons/fa";
import axios from "axios";
import "../css/Contact.css";

// Content sourced only from the original contact page
const CONTACT_INFO = [
    {
        key: "address",
        icon: FaMapMarkerAlt,
        label: "Address",
        value: "Pune, Maharashtra, India",
    },
    {
        key: "phone",
        icon: FaPhoneAlt,
        label: "Phone",
        value: "+91 9876543210",
        copyable: true,
    },
    {
        key: "email",
        icon: FaEnvelope,
        label: "Email",
        value: "support@earthbasket.com",
        copyable: true,
    },
    {
        key: "hours",
        icon: FaClock,
        label: "Working Hours",
        value: "Mon - Sat : 9 AM - 6 PM",
    },
];

const MESSAGE_LIMIT = 500;

function isCurrentlyOpen() {
    const now = new Date();
    const day = now.getDay(); // 0 Sun ... 6 Sat
    const hour = now.getHours();
    const isWorkingDay = day >= 1 && day <= 6; // Mon - Sat
    const isWorkingHour = hour >= 9 && hour < 18; // 9 AM - 6 PM
    return isWorkingDay && isWorkingHour;
}

export default function Contact() {
    const [contact, setContact] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState({ state: "idle", message: "" });
    const [copiedKey, setCopiedKey] = useState(null);
    const [open, setOpen] = useState(isCurrentlyOpen());

    // Keep the "open now / closed" badge live
    useEffect(() => {
        const id = setInterval(() => setOpen(isCurrentlyOpen()), 60000);
        return () => clearInterval(id);
    }, []);

    const filledCount = useMemo(
        () => Object.values(contact).filter((v) => v.trim().length > 0).length,
        [contact]
    );
    const progress = (filledCount / 4) * 100;

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "message" && value.length > MESSAGE_LIMIT) return;
        setContact({ ...contact, [name]: value });
    };

    const handleCopy = async (key, value) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            setTimeout(() => setCopiedKey(null), 1800);
        } catch {
            // Clipboard not available - fail silently, no layout disruption
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ state: "sending", message: "" });

        try {
            await axios.post("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/contact/send", contact);

            setStatus({
                state: "success",
                message: "Thank you! Your message has been sent.",
            });

            setContact({ name: "", email: "", subject: "", message: "" });

            setTimeout(() => setStatus({ state: "idle", message: "" }), 4000);
        } catch (error) {
            console.log(error);
            setStatus({
                state: "error",
                message: "Something went wrong. Please try again.",
            });
        }
    };

    return (
        <div className="contact-page">
            {/* Hero */}
            <section className="contact-hero">
                <span className="eyebrow">
                    <FaLeaf aria-hidden="true" /> Get in touch
                </span>

                <h1>
                    Let&apos;s grow
                    <br />
                    something together
                </h1>

                <p>
                    We&apos;d love to hear from you. Feel free to contact us for any
                    questions, suggestions, or support.
                </p>
            </section>

            {/* Content */}
            <section className="contact-grid">
                {/* Left: info */}
                <div className="contact-info">
                    <h2>Contact Details</h2>

                    <ul className="info-list">
                        {CONTACT_INFO.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <li
                                    className="info-card"
                                    style={{ animationDelay: `${i * 90}ms` }}
                                    key={item.key}
                                >
                                    <span className="info-icon">
                                        <Icon aria-hidden="true" />
                                    </span>

                                    <div className="info-text">
                                        <h4>{item.label}</h4>
                                        <p>{item.value}</p>
                                    </div>

                                    {item.key === "hours" && (
                                        <span className={`status-pill ${open ? "is-open" : "is-closed"}`}>
                                            <span className="status-dot" />
                                            {open ? "Open now" : "Closed now"}
                                        </span>
                                    )}

                                    {item.copyable && (
                                        <button
                                            type="button"
                                            className="copy-btn"
                                            onClick={() => handleCopy(item.key, item.value)}
                                            aria-label={`Copy ${item.label.toLowerCase()}`}
                                        >
                                            {copiedKey === item.key ? (
                                                <FaCheck aria-hidden="true" />
                                            ) : (
                                                <FaRegCopy aria-hidden="true" />
                                            )}
                                        </button>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Right: form */}
                <div className="contact-form-wrap">
                    <div className="form-header">
                        <h2>Send a message</h2>

                        <div className="growth-indicator" aria-hidden="true">
                            <FaSeedling
                                className="growth-icon"
                                style={{ transform: `scale(${0.65 + filledCount * 0.1})` }}
                            />
                            <div className="growth-track">
                                <div className="growth-fill" style={{ width: `${progress}%` }} />
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                        <div className="field">
                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder=" "
                                value={contact.name}
                                onChange={handleChange}
                                required
                            />
                            <label htmlFor="name">Your name</label>
                        </div>

                        <div className="field">
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder=" "
                                value={contact.email}
                                onChange={handleChange}
                                required
                            />
                            <label htmlFor="email">Your email</label>
                        </div>

                        <div className="field">
                            <input
                                id="subject"
                                type="text"
                                name="subject"
                                placeholder=" "
                                value={contact.subject}
                                onChange={handleChange}
                                required
                            />
                            <label htmlFor="subject">Subject</label>
                        </div>

                        <div className="field">
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder=" "
                                value={contact.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                            <label htmlFor="message">Write your message...</label>
                            <span className="char-count">
                                {contact.message.length}/{MESSAGE_LIMIT}
                            </span>
                        </div>

                        <button
                            type="submit"
                            className={`submit-btn state-${status.state}`}
                            disabled={status.state === "sending"}
                        >
                            {status.state === "sending" && <span className="spinner" />}
                            {status.state === "success" && <FaCheck aria-hidden="true" />}
                            <span>
                                {status.state === "sending"
                                    ? "Sending..."
                                    : status.state === "success"
                                        ? "Sent"
                                        : "Send message"}
                            </span>
                        </button>

                        {status.message && (
                            <p className={`form-status ${status.state}`} role="status">
                                {status.message}
                            </p>
                        )}
                    </form>
                </div>
            </section>
        </div>
    );
}