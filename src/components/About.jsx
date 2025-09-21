import React from "react";
import "./About.css";
import tiles1 from "../assets/tiles1.jpg";
import tiles2 from "../assets/tiles2.jpg";
import tiles3 from "../assets/tiles3.jpg";

const About = () => {
  return (
    <div className="about-section with-bg">
      <div className="about-overlay">
        <h1 className="about-title">
          VIA LACTEA <span>GRANITE</span>
        </h1>
        <p className="about-desc">
          A bright white surface accented with bold gold and gray veins,
          combining marble-like elegance with a luxurious touch.
        </p>
        <button className="about-btn">PREMIUM</button>

        <div className="about-images">
          <div className="cylinder-img small">
            <img src={tiles1} alt="Granite Small" />
          </div>
          <div className="cylinder-img medium">
            <img src={tiles2} alt="Granite Medium" />
          </div>
          <div className="cylinder-img main">
            <img src={tiles3} alt="Main Granite" />
          </div>
          <div className="cylinder-img medium">
            <img src={tiles2} alt="Granite Medium" />
          </div>
          <div className="cylinder-img small">
            <img src={tiles1} alt="Granite Small" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
