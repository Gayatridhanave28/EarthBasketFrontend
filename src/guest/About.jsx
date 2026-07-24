import React, { useEffect, useRef, useState } from "react";
import { FaLeaf, FaRecycle, FaShippingFast, FaUsers } from "react-icons/fa";
import "../css/About.css";

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

export default function About() {
  const [heroRef, heroVisible] = useReveal();
  const [aboutRef, aboutVisible] = useReveal();
  const [missionRef, missionVisible] = useReveal();
  const [featuresRef, featuresVisible] = useReveal();

  const features = [
    {
      icon: <FaRecycle />,
      title: "100% Eco Products",
      desc: "Biodegradable and recyclable products for a cleaner environment.",
    },
    {
      icon: <FaShippingFast />,
      title: "Fast Delivery",
      desc: "Quick and secure delivery across India.",
    },
    {
      icon: <FaUsers />,
      title: "Trusted Community",
      desc: "Thousands of happy customers choosing sustainable shopping every day.",
    },
  ];

  return (
    <div className="about-page">

      {/* Hero */}
      <section className={`about-hero ${heroVisible ? "reveal" : ""}`} ref={heroRef}>
        <span className="hero-badge">🌍 Our Story</span>

        <h1>About EarthBasket</h1>

        <p>
          Building a greener future by making eco-friendly products
          affordable, accessible, and sustainable for everyone.
        </p>
      </section>

      {/* Who We Are — split layout with animated eco scene */}
      <section className={`about-split ${aboutVisible ? "reveal" : ""}`} ref={aboutRef}>

        <div className="split-image">
          <div className="eco-scene">

            <div className="eco-sun"></div>

            <svg className="eco-hills" viewBox="0 0 400 200" preserveAspectRatio="none">
              <path d="M0,140 C80,100 140,170 220,120 C300,80 340,150 400,110 L400,200 L0,200 Z" className="hill hill-back" />
              <path d="M0,170 C90,130 160,190 240,150 C310,120 350,180 400,150 L400,200 L0,200 Z" className="hill hill-front" />
            </svg>

            <div className="eco-tree tree-1">
              <div className="trunk"></div>
              <div className="foliage foliage-1"></div>
              <div className="foliage foliage-2"></div>
              <div className="foliage foliage-3"></div>
            </div>

            <div className="eco-tree tree-2">
              <div className="trunk"></div>
              <div className="foliage foliage-1"></div>
              <div className="foliage foliage-2"></div>
            </div>

            <div className="eco-sprout sprout-1">
              <span></span><span></span>
            </div>
            <div className="eco-sprout sprout-2">
              <span></span><span></span>
            </div>

            <div className="floating-leaf leaf-a">🍃</div>
            <div className="floating-leaf leaf-b">🍃</div>
            <div className="floating-leaf leaf-c">🍃</div>

          </div>
        </div>

        <div className="split-content">
          <span className="tag">Who We Are</span>

          <p>
            EarthBasket is an eco-friendly online shopping platform that
            encourages sustainable living by offering biodegradable,
            recyclable, and environmentally safe products.
          </p>

          <p>
            Our goal is to reduce plastic waste and promote green
            alternatives for everyday household needs.
          </p>
        </div>

      </section>

      {/* Mission & Vision — flip cards */}
      <section className={`mission-section ${missionVisible ? "reveal" : ""}`} ref={missionRef}>

        <div className="flip-card">
          <div className="flip-inner">
            <div className="flip-front">
              <FaLeaf className="mission-icon" />
              <h3>Our Mission</h3>
            </div>
            <div className="flip-back">
              <p>
                To inspire people to adopt sustainable lifestyles through
                eco-friendly products.
              </p>
            </div>
          </div>
        </div>

        <div className="flip-card">
          <div className="flip-inner">
            <div className="flip-front">
              <FaRecycle className="mission-icon" />
              <h3>Our Vision</h3>
            </div>
            <div className="flip-back">
              <p>
                To become India's leading marketplace for sustainable and
                environmentally responsible shopping.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* Why Choose — interactive grid */}
      <section className={`why-about ${featuresVisible ? "reveal" : ""}`} ref={featuresRef}>

        <h2>Why Choose EarthBasket?</h2>

        <div className="features-grid">

          {features.map((f, i) => (
            <div
              className="feature-card"
              key={i}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}