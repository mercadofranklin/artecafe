import React from "react";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h1>Tradicion del cafe</h1>
        <p>Disfruta de la mejor experiencia de cafe en el corazón de la ciudad</p>
        <button className="hero-btn">Ver Menu</button>
      </div>
    </section>
  );
}
