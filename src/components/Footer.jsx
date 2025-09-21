import React from 'react';
import './Footer.css';
import logo from '../assets/logo.jpg';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section customer-service">
          <div className="logo-container">
            <img src={logo} alt="TME Surfaces Logo" className="footer-logo" />
          </div>
          <h3>CUSTOMER SERVICE</h3>
          <ul>
            <li>Quartzite</li>
            <li>Engineered Quartz</li>
            <li>Marble</li>
            <li>Granite</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>NEWSLETTER</h3>
          <div className="newsletter-form">
            <input type="email" placeholder="Email address" />
            <button>GO</button>
          </div>
          <div className="social-media">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="facebook"
            >
              <FaFacebookF /> Facebook
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram"
            >
              <FaInstagram /> Instagram
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Our Showroom</h3>
          <p>6428 Warren Dr NW, Norcross, GA 30093</p>
          <p>info@tmesurfaces.com</p>
          <p>(470) - 299 - 4898</p>
        </div>

        <div className="footer-section">
          <h3>Timing</h3>
          <p>Monday - Friday (9AM to 5PM)</p>
          <p>Sat (9AM to 1PM)</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2023 TME SURFACES. Powered by trafiosecite.</p>
      </div>
    </footer>
  );
};

export default Footer;
