import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../css/Hero.css";

function Hero() {
    const sectionRef = useRef(null);
    const [growth, setGrowth] = useState(0); // 0 -> 1

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const calcGrowth = () => {
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;

            // How much of the hero has scrolled past the top of the viewport
            // progress = 0 when hero top is at viewport bottom (just entering)
            // progress = 1 when hero top has scrolled up past viewport top
            const start = vh;              // section top at bottom of screen
            const end = rect.height * 0.6; // section mostly scrolled through
            const raw = (start - rect.top) / (start - end);
            const clamped = Math.min(1, Math.max(0, raw));
            setGrowth(clamped);
        };

        calcGrowth();
        window.addEventListener("scroll", calcGrowth, { passive: true });
        window.addEventListener("resize", calcGrowth);

        return () => {
            window.removeEventListener("scroll", calcGrowth);
            window.removeEventListener("resize", calcGrowth);
        };
    }, []);

    // Derived animation values based on scroll growth
    const stemHeight = 20 + growth * 130;   // px, grows upward
    const leafScale = Math.min(1, growth * 1.6);
    const flowerOpacity = Math.max(0, (growth - 0.6) / 0.4);

    return (
        <section className="hero" ref={sectionRef}>

            <div className="hero-left">

                <span className="hero-tag">
                    🌱 Sustainable Living Starts Here
                </span>

                <h1>
                    Eco-Friendly Products
                    <br />
                    For A Better Tomorrow
                </h1>

                <p>
                    Discover biodegradable, recyclable and environmentally
                    friendly products that help protect nature while making
                    your everyday life healthier.
                </p>

                <div className="hero-buttons">

                    <Link to="/products" className="shop-bttn">
                        Shop Now
                    </Link>

                    <Link to="/about" className="learn-bttn">
                        Learn More
                    </Link>

                </div>

            </div>

            <div className="hero-right">

                <div className="plant-scene">

                    {/* Sun */}
                    <div className="sun-wrapper">
                        <div className="sun-glow"></div>
                        <svg className="sun" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="28" className="sun-core" />
                            {[...Array(8)].map((_, i) => (
                                <line
                                    key={i}
                                    x1="50"
                                    y1="10"
                                    x2="50"
                                    y2="0"
                                    className="sun-ray"
                                    transform={`rotate(${i * 45} 50 50)`}
                                />
                            ))}
                        </svg>
                    </div>

                    {/* Plant + Pot */}
                    <div className="plant-wrapper">
                        <svg
                            className="plant-svg"
                            viewBox="0 0 200 260"
                            preserveAspectRatio="xMidYMax meet"
                        >
                            {/* Stem */}
                            <line
                                x1="100"
                                y1="200"
                                x2="100"
                                y2={200 - stemHeight}
                                className="stem"
                            />

                            {/* Leaves (appear as it grows) */}
                            <g
                                className="leaf-position leaf-left-position"
                                style={{
                                    transform: `translate(100px, ${200 - stemHeight * 0.55}px) scale(${leafScale})`,
                                }}
                            >
                                <g className="leaf leaf-left">
                                    <path d="M0,0 C-30,-10 -35,-30 -5,-35 C10,-20 15,-5 0,0 Z" />
                                </g>
                            </g>

                            <g
                                className="leaf-position leaf-right-position"
                                style={{
                                    transform: `translate(100px, ${200 - stemHeight * 0.8}px) scale(${leafScale})`,
                                }}
                            >
                                <g className="leaf leaf-right">
                                    <path d="M0,0 C30,-10 35,-30 5,-35 C-10,-20 -15,-5 0,0 Z" />
                                </g>
                            </g>

                            {/* Flower / bloom at the top once fully grown */}
                            <g
                                className="flower"
                                style={{
                                    transform: `translate(100px, ${200 - stemHeight}px)`,
                                    opacity: flowerOpacity,
                                }}
                            >
                                {[...Array(6)].map((_, i) => (
                                    <ellipse
                                        key={i}
                                        cx="0"
                                        cy="-10"
                                        rx="6"
                                        ry="12"
                                        className="petal"
                                        transform={`rotate(${i * 60})`}
                                    />
                                ))}
                                <circle cx="0" cy="0" r="6" className="flower-center" />
                            </g>

                            {/* Pot */}
                            <path
                                d="M60,200 L140,200 L130,250 Q100,258 70,250 Z"
                                className="pot"
                            />
                            <rect x="55" y="192" width="90" height="14" rx="4" className="pot-rim" />
                        </svg>

                        <div className="ground-shadow"></div>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;