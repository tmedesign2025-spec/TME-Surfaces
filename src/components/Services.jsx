import React, { useState } from "react";
import "./Services.css";

// Import your service images
import kitchen1 from "../assets/kitchen1.png";
import kitchen2 from "../assets/kitchen2.png";
import kitchen3 from "../assets/kitchen3.png";
import kitchen4 from "../assets/kitchen4.png";

const Services = () => {
  const [activeTab, setActiveTab] = useState("kitchen");

  const services = {
    kitchen: [kitchen1, kitchen2, kitchen3, kitchen4, kitchen2, kitchen3, kitchen3],
    bathroom: [kitchen1, kitchen1, kitchen2, kitchen4, kitchen2, kitchen3, kitchen3],
    firewall: [kitchen1, kitchen2, kitchen3, kitchen4, kitchen1, kitchen3, kitchen3],
    vanity: [kitchen1, kitchen4, kitchen3, kitchen4, kitchen2, kitchen3, kitchen3],
  };

  // split services[activeTab] into 5 columns as per pattern
  const getColumnLayout = (images) => {
    return [
      [images[0]],                        // column 1 → 1 image
      [images[1], images[2]],             // column 2 → 2 stacked
      [images[3]],                        // column 3 → 1 image
      [images[4], images[5]],             // column 4 → 2 stacked
      [images[6]],                        // column 5 → 1 image
    ];
  };

  const columns = getColumnLayout(services[activeTab]);

  return (
    <section className="services-section">
      <h5 className="services-subtitle">OUR SERVICES</h5>
      <h2 className="services-title">
        Trusted by <span>10,000+ customers</span> worldwide
      </h2>

      {/* Service Filter Buttons */}
      <div className="service-filters">
        {["kitchen", "bathroom", "firewall", "vanity"].map((tab) => (
          <button
            key={tab}
            className={`filter-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Custom Column Layout */}
      <div className="services-gallery">
        {columns.map((col, colIdx) => (
          <div
            key={colIdx}
            className={`service-column ${colIdx % 2 === 0 ? "single-col" : "double-col"}`}
          >
            {col.map((img, idx) => (
              <div key={idx} className="service-card">
                <img src={img} alt={`service-${colIdx}-${idx}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
