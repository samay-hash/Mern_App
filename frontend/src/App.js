import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [apiMessage, setApiMessage] = useState("");
  const [stats, setStats] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [notification, setNotification] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/test")
      .then((response) => response.json())
      .then((data) => setApiMessage(data.message))
      .catch((error) => console.log("Backend not connected:", error));

    fetchStats();
  }, []);

  const fetchStats = () => {
    fetch("http://localhost:5000/api/stats")
      .then((response) => response.json())
      .then((data) => setStats(data))
      .catch((error) => console.log("Failed to load stats:", error));
  };

  const showNotification = (message, isError = false) => {
    setNotification({ message, isError });
    setTimeout(() => setNotification(""), 3000);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, name }),
      });
      const data = await response.json();
      if (response.ok) {
        showNotification(data.message);
        setEmail("");
        setName("");
        fetchStats();
      } else {
        showNotification(data.error, true);
      }
    } catch {
      showNotification("subscription failed please try again.");
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification(data.message);
        setContactForm({ name: "", email: "", message: "" });
        fetchStats();
      } else {
        showNotification(data.error, true);
      }
    } catch (error) {
      showNotification("Failed to send message. Please try again.", true);
    }
  };

  return (
    <div className="App">
      {notification && (
        <div
          className={`notification ${
            notification.isError ? "error" : "success"
          }`}
        >
          {notification.message}
        </div>
      )}

      <nav className="navbar">
        <div className="nav-container">
          <h2 className="logo">MERN App</h2>

          <ul className="nav-menu">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#stats">Stats</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to Our MERN Stack Application</h1>
          <p>
            Build amazing web applications with MongoDB, Express, React, and
            Node.js
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Learn More</button>
          </div>

          {apiMessage ? (
            <div className="status connected"> {apiMessage}</div>
          ) : (
            <div className="status connecting">
              ⏳ Connecting to backend... (make sure backend is running)
            </div>
          )}
        </div>
      </section>

      <section id="stats" className="stats">
        <div className="container">
          <h2>Live Website Statistics</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>Subscribers</h3>
              <p className="stat-number">{stats ? stats.subscribers : "0"}</p>
              <p>Newsletter subscribers</p>
            </div>

            <div className="stat-card">
              <h3>Contacts</h3>
              <p className="stat-number">{stats ? stats.totalContacts : "0"}</p>
              <p>Total messages received</p>
            </div>

            <div className="stat-card">
              <h3>Status</h3>
              <p className="stat-number">{stats ? "Online" : "Offline"}</p>
              <p>server status</p>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="features">
        <div className="container">
          <h2>Why Choose MERN Stack?</h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚛️</div>
              <h3>React Frontend</h3>
              <p>
                Build interactive user interfaces with modern React components
                and hooks.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Express Backend</h3>
              <p>
                Fast and minimal web framework for Node.js with robust API
                capabilities.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🗄️</div>
              <h3>MongoDB Database</h3>
              <p>Flexible NoSQL database for modern application development.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3>Full Stack JavaScript</h3>
              <p>
                Use JavaScript across entire stack for seamless development.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="newsletter">
        <div className="container">
          <h2>Stay Updated</h2>
          <p></p>

          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="text"
              placeholder="Your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Contact Us</h2>
          {/* <p>Have questions? Get in touch with us!</p> */}

          <form onSubmit={handleContactSubmit} className="contact-form">
            <input
              type="text"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(e) =>
                setContactForm({ ...contactForm, name: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={contactForm.email}
              onChange={(e) =>
                setContactForm({ ...contactForm, email: e.target.value })
              }
              required
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              value={contactForm.message}
              onChange={(e) =>
                setContactForm({ ...contactForm, message: e.target.value })
              }
              required
            ></textarea>

            <button type="submit" className="btn primary">
              Send Message
            </button>
          </form>
        </div>
      </section>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 MERN Stack App. All rights reserved.</p>

          <div className="social-links">
            <a href="#github">GitHub</a>
            <a href="#twitter">Twitter</a>
            <a href="#linkedin">Linkedin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;



