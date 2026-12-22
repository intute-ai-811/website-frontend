import { useState, useRef, Suspense, lazy } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./contactPage.css";
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { MdEmail } from "react-icons/md";

// Lazy load the map component
const MapComponent = lazy(() => import("../../components/MapComponent"));

const INTERESTS = [
  "VeloConnect Lite",
  "VeloConnect Pro",
  "EVCC",
  "Telematics and fleet dashboard",
  "Factory automation",
  "Datasheet or pinout",
  "Partnership",
  "Other",
];

const TELL_US = [
  ["Vehicle controller", "Vehicle type, battery voltage, the CAN networks, and the signals and loads to control"],
  ["Charging", "Battery voltage, charging power you are aiming for, and the vehicle's CAN setup"],
  ["Telematics and dashboard", "Number and type of vehicles, and what you want to track"],
  ["Factory automation", "What the line builds, the machines on it, and what to measure or automate"],
];

// Max length the backend accepts for the interest label (it travels inside the message).
const MAX_INTEREST = 80;

const ContactUs = () => {
  const [searchParams] = useSearchParams();
  const askedFor = (searchParams.get("interest") || "").trim().slice(0, MAX_INTEREST);
  const interestOptions = askedFor && !INTERESTS.includes(askedFor) ? [askedFor, ...INTERESTS] : INTERESTS;
  const [interest, setInterest] = useState(askedFor);
  const [formData, setFormData] = useState({ name: "", email: "", message: "", hp_field: "" });
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const trimmedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: interest
        ? `[Interested in: ${interest}]\n\n${formData.message.trim()}`
        : formData.message.trim(),
      hp_field: formData.hp_field, // honeypot: always empty for real users
    };

    if (!trimmedData.name || !trimmedData.email || !formData.message.trim()) {
      setStatusMessage("Please fill in all fields.");
      setTimeout(() => setStatusMessage(""), 5000);
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setStatusMessage("Sending...");

    try {
      await axios.post("/api/contact", trimmedData, {
        headers: { "Content-Type": "application/json" },
      });
      setStatusMessage("Message sent successfully!");
      setFormData({ name: "", email: "", message: "", hp_field: "" });
      setInterest("");
      setTimeout(() => setStatusMessage(""), 5000);
    } catch (error) {
      const serverError = error.response?.data?.error;
      setStatusMessage(
        serverError ? `Error: ${serverError}` : "Error sending message. Try again later."
      );
      console.error("Form submission error:", error);
      setTimeout(() => setStatusMessage(""), 5000);
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-container">
      {/* Animated Background */}
      <div className="contact-bg-orb orb-1"></div>
      <div className="contact-bg-orb orb-2"></div>
      <div className="contact-bg-grid"></div>

      {/* Hero Section */}
      <section className="contact-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="hero-label"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span>Let's Connect</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Get in <span className="highlight-text">Touch</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Tell us about your vehicle or your production line. Ask for a quote, a
            datasheet or a dashboard demo, and we will get back to you.
          </motion.p>
        </motion.div>
      </section>

      {/* Main Content Section */}
      <section className="contact-content-section">
        <div className="content-wrapper">
          {/* Contact Form */}
          <motion.div
            className="form-section"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="form-header">
              <h2 className="form-title">Send us a Message</h2>
              <p className="form-subtitle">
                Fill out the form below and we'll get back to you shortly
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="interest" className="form-label">I'm interested in</label>
                <select
                  id="interest"
                  name="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="form-input form-select-dark"
                >
                  <option value="">Choose a topic (optional)</option>
                  {interestOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your vehicle or production line..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                />
              </div>

              {/* Honeypot for spam bots: hidden from people and screen readers */}
              <div className="contact-hp" aria-hidden="true">
                <label htmlFor="hp_field">Leave this field empty</label>
                <input
                  type="text"
                  id="hp_field"
                  name="hp_field"
                  tabIndex={-1}
                  autoComplete="off"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  data-bwignore="true"
                  data-form-type="other"
                  value={formData.hp_field}
                  onChange={handleChange}
                />
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <FaPaperPlane className="button-icon" />
              </button>

              {statusMessage && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  className={`status-message ${/^(Error|Please)/.test(statusMessage) ? "error" : "success"}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {statusMessage}
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            className="info-section"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="info-header">
              <h2 className="info-title">Contact Information</h2>
              <p className="info-subtitle">
                Get in touch through any of these channels
              </p>
            </div>

            <div className="info-cards">
              <motion.div
                className="info-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="card-icon-wrapper email-icon">
                  <MdEmail className="card-icon" />
                </div>
                <div className="card-content">
                  <h3 className="card-title">Email Us</h3>
                  <a href="mailto:info@intute.in" className="card-link">
                    info@intute.in
                  </a>
                  <p className="card-description">
                    Send us an email anytime
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="info-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="card-icon-wrapper location-icon">
                  <HiLocationMarker className="card-icon" />
                </div>
                <div className="card-content">
                  <h3 className="card-title">Visit Us</h3>
                  <p className="card-address">
                    A5, Sector-68, NOIDA - 201303<br />
                    Uttar Pradesh, India
                  </p>
                  <p className="card-description">
                    Come visit our office
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="tell-us">
              <h3 className="tell-us-title">What to tell us</h3>
              <dl className="tell-us-list">
                {TELL_US.map(([topic, detail]) => (
                  <div className="tell-us-row" key={topic}>
                    <dt>{topic}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="tell-us-note">Datasheets and pinouts are sent on request.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <motion.section
        className="map-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="map-header">
          <h2 className="map-title">Find Us on the Map</h2>
          <p className="map-subtitle">Located in the heart of NOIDA's tech hub</p>
        </div>

        <div className="map-wrapper">
          <Suspense fallback={
            <div className="map-loading">
              <div className="loading-spinner"></div>
              <p>Loading map...</p>
            </div>
          }>
            <MapComponent />
          </Suspense>
        </div>
      </motion.section>
    </div>
  );
};

export default ContactUs;