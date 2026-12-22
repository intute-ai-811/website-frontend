import { Link } from "react-router-dom";
import "./footer.css";
import { 
  FaLinkedin, 
  FaInstagram, 
  FaYoutube, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaAward 
} from "react-icons/fa";
import logo from "../../assets/startupIndia.png";

const Footer = () => {
  return (
    <footer className="footer-container">
      {/* Grid Overlay */}
      <div className="footer-grid-overlay"></div>

      {/* Main Content */}
      <div className="footer-content-wrapper">
        {/* LEFT: Logo & Tagline */}
        <div className="footer-left">
          <div className="footer-logo-wrapper">
            <img src={logo} alt="Startup India Recognition" className="footer-logo" />
          </div>
          
          <p className="footer-tagline">
            <span className="highlight">Electronics, software and automation</span> for
            electric vehicles: controllers, charging, connected fleets and the lines that build them.
          </p>

          <div className="footer-recognition">
            <FaAward size={20} />
            <span>Recognized by Startup India</span>
          </div>
        </div>

        {/* CENTER: Quick Links */}
        <div className="footer-center">
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <div className="footer-links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/products/veloconnect-lite" className="footer-link">VeloConnect Lite</Link>
              <Link to="/products" className="footer-link">Products</Link>
              <Link to="/products/veloconnect-pro" className="footer-link">VeloConnect Pro</Link>
              <Link to="/factory-automation" className="footer-link">Automation</Link>
              <Link to="/products/evcc" className="footer-link">EVCC</Link>
              <Link to="/about" className="footer-link">About Us</Link>
              <Link to="/products/telematics" className="footer-link">Telematics &amp; AI</Link>
              <Link to="/team" className="footer-link">Our Team</Link>
              <Link to="/products/erp" className="footer-link">ERP CRM</Link>
              <Link to="/get-demo" className="footer-link">Demos</Link>
              <Link to="/vision" className="footer-link">Our Vision</Link>
              <Link to="/blog" className="footer-link">Blog</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-section">
            <h3 className="footer-heading">Connect</h3>
            <div className="footer-socials">
              <a 
                href="https://linkedin.com/company/intute-ai-technologies-pvt-ltd" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon-wrapper"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={22} className="social-icon" />
              </a>
              <a 
                href="https://www.instagram.com/intute_ai?igsh=eWozcmJqM2FiZXU4&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon-wrapper"
                aria-label="Instagram"
              >
                <FaInstagram size={22} className="social-icon" />
              </a>
              <a 
                href="https://www.youtube.com/@Intute-Ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon-wrapper"
                aria-label="YouTube"
              >
                <FaYoutube size={22} className="social-icon" />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: Contact Info */}
        <div className="footer-right">
          <h3 className="footer-heading">Get in Touch</h3>
          <div className="footer-contact-wrapper">
            <div className="footer-contact-item">
              <FaEnvelope size={22} className="footer-contact-icon" />
              <div className="footer-contact-text">
                <a href="mailto:info@intute.in">info@intute.in</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <FaMapMarkerAlt size={22} className="footer-contact-icon" />
              <div className="footer-contact-text">
                A5, Sector-68, NOIDA - 201303<br />
                Uttar Pradesh, India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: Copyright */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Intute.ai Technologies Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;