import React from "react";
import "./TilesSpecification.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

// import your images
import mainImg from "../assets/tiles3.jpg";
import img1 from "../assets/tiles1.jpg";
import img2 from "../assets/tiles2.jpg";



const TilesSpecification = () => {
  return (
    <div className="tiles-spec-container">
      {/* Header Section */}
      <div className="tiles-banner">
        <div
          className="banner-image left"
          style={{ backgroundImage: `url(${img1})` }}
        ></div>
        <h1>LUXURY STONES</h1>
        <div
          className="banner-image right"
          style={{ backgroundImage: `url(${img1})` }}
        ></div>
      </div>

      {/* Content */}
      <div className="tiles-content">
        {/* Header */}
        <div className="tiles-header">
          <div>
            <h2>Via Lactea Moodboard</h2>
            <p>
              A bright white surface accented with bold gold and gray veins,
              combining marble-like elegance with a luxurious touch.
            </p>
          </div>
       <div className="share-links">
          <span>Share moodboard:</span>
          {/* Social Icons */}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a
            href="mailto:someone@example.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-solid fa-envelope"></i>
          </a>
     </div>

        </div>

        {/* Body */}
        <div className="tiles-body">
          {/* Left side with images */}
          <div className="tiles-images">
            <div className="main-image">
              <img src={mainImg} alt="Via Lactea" />
              <span className="image-label">VIA LACTEA</span>
            </div>
            <div className="small-images">
              <img src={img1} alt="Tile 1" />
              <img src={img2} alt="Tile 2" />
            </div>
          </div>

          {/* Right side with colors and specs */}
          <div className="tiles-spec">
            {/* Colors */}
            <div className="color-palette">
              <div className="color-item">
                <div className="color-circle black"></div>
                <p>
                  Black<br />
                  <span>Granite</span>
                </p>
              </div>
              <div className="color-item">
                <div className="color-circle gray"></div>
                <p>
                  Gray - Blue<br />
                  <span>Granite</span>
                </p>
              </div>
              <div className="color-item">
                <div className="color-circle light-black"></div>
                <p>
                  Light - Black<br />
                  <span>Granite</span>
                </p>
              </div>
            </div>

            {/* Specifications */}
            <div className="spec-box">
              <h1>Specification</h1>
              <ul>
                <li><span>Material</span>: Granite</li>
                <li><span>Finish</span>: Polished</li>
                <li><span>Thickness</span>: 20mm / 30mm</li>
                <li><span>Origin</span>: India</li>
                <li><span>Available Sizes</span>: Random</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TilesSpecification;
