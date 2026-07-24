import React, { useEffect, useRef, useState } from "react";
import {
  FaLeaf,
  FaShippingFast,
  FaRecycle,
  FaLock,
} from "react-icons/fa";

import "../css/WhyChooseUs.css";

const cardsData = [
  {
    icon: <FaLeaf />,
    title: "100% Eco-Friendly",
    desc: "Our products are biodegradable, recyclable, and made using sustainable materials.",
  },
  {
    icon: <FaShippingFast />,
    title: "Fast Delivery",
    desc: "Get your eco-friendly products delivered safely and quickly to your doorstep.",
  },
  {
    icon: <FaRecycle />,
    title: "Reduce Waste",
    desc: "Support a greener planet by choosing reusable and recyclable household products.",
  },
  {
    icon: <FaLock />,
    title: "Secure Shopping",
    desc: "Shop confidently with secure payments and reliable customer support.",
  },
];

function WhyChooseUs() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [visible, setVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          sectionObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) sectionObserver.observe(sectionRef.current);

    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleCards((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.3 }
    );

    cardRefs.current.forEach((el) => {
      if (el) cardObserver.observe(el);
    });

    return () => cardObserver.disconnect();
  }, []);

  return (
    <section className={`why-choose ${visible ? "in-view" : ""}`} ref={sectionRef}>

      <div className="section-title">
        <h2>Why Choose EarthBasket?</h2>

        <p>
          We are committed to providing eco-friendly, high-quality products
          that help create a healthier and more sustainable future.
        </p>
      </div>

      <div className="why-container">

        {cardsData.map((card, index) => (
          <div
            key={index}
            className={`why-card ${visibleCards.includes(index) ? "card-visible" : ""}`}
            style={{ transitionDelay: `${index * 0.15}s` }}
            ref={(el) => (cardRefs.current[index] = el)}
            data-index={index}
          >
            <div className="icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>

            <p>{card.desc}</p>

            <span className="card-glow"></span>
          </div>
        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;