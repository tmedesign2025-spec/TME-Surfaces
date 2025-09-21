import React from "react";
import "./Explore.css";

import img1 from "../assets/tiles3.jpg";
import img2 from "../assets/explore1.jpg";
const Explore = () => {
  return (
    <section className="explore-section">
      <div className="explore-header">
        <h2>Explore Similar Designs</h2>
        <p>
          Love this design but want to explore more? Browse these equally
          stunning designs featuring similar tones and movement.
        </p>
      </div>

      <div className="explore-grid">
        <div className="explore-card">
          <img
            src={img1}
            alt="Black Thunder"
          />
          <div className="explore-label">BLACK THUNDER</div>
        </div>

        <div className="explore-card">
          <img
            src={img2}
          />
          <div className="explore-label">BLACK FOREST</div>
        </div>
      </div>
    </section>
  );
};

export default Explore;