// src/layout/layout_components/Hero.tsx
import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero__panel" role="region" aria-label="Intro">
        <h2 className="hero__title">Delicious Food, Delivered To You</h2>
        <p className="hero__subtitle">
          Choose your favorite meal from our broad selection of available meals
          and enjoy a delicious <br></br>lunch or dinner at home.
        </p>
        <p className="hero__subtitle">
          All our meals are cooked with high-quality ingredients, just-in-time
          and of course by<br></br>experienced chefs!
        </p>
      </div>

      {/* taglio diagonale in basso */}
      <div className="hero__cut" aria-hidden />
    </section>
  );
};

export default Hero;
