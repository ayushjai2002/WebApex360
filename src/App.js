import React, { useEffect, useState } from "react";
import "./App.css";
import {
  FaHeartbeat,
  FaUniversity,
  FaShoppingCart,
  FaGraduationCap,
  FaIndustry,
  FaBolt,
  FaShieldAlt,
  FaTruck
} from "react-icons/fa";
import { useState } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { FaReact, FaAngular, FaVuejs, FaAws, FaDocker, FaNodeJs, FaJava } from "react-icons/fa";
import { SiMongodb, SiPostgresql, SiGooglecloud, SiKubernetes, SiPython } from "react-icons/si";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Technologies />
      <Staffing />
      <Industries />
      <Contact />
      <Footer />
    </>
  );
}

/* ================= NAVBAR ================= */

function Navbar() {
  return (
    <nav className="navbar">
      <h2>WebApex 360</h2>
      <div>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#technologies">Technologies</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

/* ================= HERO ================= */

function Hero() {

  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  return (
    <section className="hero">

      <Particles
  init={particlesInit}
  options={{
    fullScreen: { enable: false },

    fpsLimit: 60,

    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab",
        },
        onClick: {
          enable: true,
          mode: "repulse",
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 150,
          links: {
            opacity: 0.6,
          },
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
      },
    },

    particles: {
      color: {
        value: "#38bdf8", // Blue accent
      },

      links: {
        color: "#2563eb", // Slight darker blue
        distance: 160,
        enable: true,
        opacity: 0.4,
        width: 1,
      },

      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        speed: 1,
      },

      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 75,
      },

      opacity: {
        value: 0.6,
      },

      shape: {
        type: "circle",
      },

      size: {
        value: { min: 1, max: 4 },
      },
    },

    detectRetina: true,
  }}
  className="particles"
/>

      <div className="hero-content">
        <h1>Empowering Businesses Through Technology & Talent</h1>
        <p>
          WebApex 360 delivers innovative IT solutions and elite staffing services 
          for global enterprises.
        </p>
        <button className="btn-primary">Get Started</button>
      </div>

    </section>
  );
}

/* ================= ABOUT ================= */

function About() {
  return (
    <section id="about" className="section reveal">
      <h2>Your Trusted Technology Partner</h2>
      <p>
        With over a decade of expertise, WebApex 360 helps businesses transform, 
        innovate and scale using modern technologies.
      </p>
    </section>
  );
}

/* ================= ANIMATED COUNTERS ================= */

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <h2>
      {count}
      {suffix}
    </h2>
  );
}

function Stats() {
  return (
    <section className="section light-bg reveal">
      <div className="stats-grid">
        <div>
          <Counter target={10} suffix="+" />
          <p>Years Experience</p>
        </div>

        <div>
          <Counter target={100} suffix="+" />
          <p>Clients Served</p>
        </div>

        <div>
          <Counter target={250} suffix="+" />
          <p>Projects Delivered</p>
        </div>
      </div>
    </section>
  );
}

/* ================= SERVICES ================= */

function Services() {
  const services = [
    "Custom Software Development",
    "Web & Mobile Applications",
    "Cloud & DevOps Solutions",
    "Cybersecurity Services",
    "IT Consulting & Support"
  ];

  return (
    <section id="services" className="section reveal">
      <h2>Our IT Services</h2>
      <div className="grid">
        {services.map((item, index) => (
          <div key={index} className="card">
            <h3>{item}</h3>
            <p>Enterprise-grade scalable solutions tailored for business growth.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= TECHNOLOGY ICONS ================= */

function Technologies() {
  const [activeTab, setActiveTab] = useState("Frontend");

  const techData = {
    Frontend: [
      { name: "React", icon: <FaReact /> },
      { name: "Angular", icon: <FaAngular /> },
      { name: "Vue.js", icon: <FaVuejs /> }
    ],
    Backend: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Python", icon: <SiPython /> },
      { name: "Java", icon: <FaJava /> }
    ],
    Cloud: [
      { name: "AWS", icon: <FaAws /> },
      { name: "Google Cloud", icon: <SiGooglecloud /> }
    ],
    DevOps: [
      { name: "Docker", icon: <FaDocker /> },
      { name: "Kubernetes", icon: <SiKubernetes /> }
    ],
    Database: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> }
    ]
  };

  return (
    <section id="technologies" className="tech-modern-section">
      <div className="tech-modern-container">

        <h2>Technologies We Use</h2>
        <p className="tech-modern-subtitle">
          Modern tools & frameworks powering scalable digital solutions.
        </p>

        {/* TABS */}
        <div className="tech-tabs">
          {Object.keys(techData).map((category) => (
            <button
              key={category}
              className={activeTab === category ? "tech-tab active" : "tech-tab"}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="tech-modern-grid">
          {techData[activeTab].map((item, index) => (
            <div key={index} className="tech-modern-card">
              <div className="tech-modern-icon">{item.icon}</div>
              <p>{item.name}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ================= STAFFING ================= */

function Staffing() {
  return (
    <section className="section reveal">
      <h2>Staffing & Talent Solutions</h2>
      <div className="grid">
        <div className="card">
          <h3>Top Talent</h3>
          <p>Engineers, Designers, Data Scientists & Product Leaders.</p>
        </div>
        <div className="card">
          <h3>Flexible Hiring</h3>
          <p>Contract, Contract-to-Hire & Direct Placement.</p>
        </div>
        <div className="card">
          <h3>30-Day Guarantee</h3>
          <p>Free replacement if expectations are not met.</p>
        </div>
      </div>
    </section>
  );
}

/* ================= INDUSTRIES ================= */

function Industries() {
  const industries = [
    { name: "Healthcare", icon: <FaHeartbeat /> },
    { name: "Finance", icon: <FaUniversity /> },
    { name: "E-Commerce", icon: <FaShoppingCart /> },
    { name: "Education", icon: <FaGraduationCap /> },
    { name: "Manufacturing", icon: <FaIndustry /> },
    { name: "Energy", icon: <FaBolt /> },
    { name: "Insurance", icon: <FaShieldAlt /> },
    { name: "Transportation", icon: <FaTruck /> }
  ];

  return (
    <section className="industries-section">
      <div className="industries-container">
        <h2>Industries We Serve</h2>
        <p className="industries-subtitle">
          Delivering industry-specific solutions with deep domain expertise.
        </p>

        <div className="industries-grid">
          {industries.map((industry, index) => (
            <div key={index} className="industry-card">
              <div className="industry-icon">{industry.icon}</div>
              <h4>{industry.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CONTACT ================= */

function Contact() {
  return (
    <section id="contact" className="contact-section">

      {/* TOP WAVE */}
      <div className="wave-top">
        <svg viewBox="0 0 1440 320">
          <path
            fill="#0f172a"
            fillOpacity="1"
            d="M0,160L60,144C120,128,240,96,360,106.7C480,117,600,171,720,176C840,181,960,139,1080,122.7C1200,107,1320,117,1380,122.7L1440,128L1440,0L0,0Z"
          ></path>
        </svg>
      </div>

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">
          <h2>Let’s Build Something Great Together</h2>
          <p>
            Whether you need innovative IT solutions or top-tier tech talent,
            WebApex 360 is ready to support your business growth journey.
          </p>

          <div className="contact-details">
            <p><strong>Email:</strong> info@webapex360.com</p>
            <p><strong>Phone:</strong> +1 (000) 000-0000</p>
            <p><strong>Location:</strong> United States</p>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-form-card">
          <h3>Get In Touch</h3>
          <form>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message" rows="5" required />
            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
/* ================= FOOTER ================= */

function Footer() {
  return (
    <footer className="footer">
      © 2026 WebApex 360 | Empowering Innovation
    </footer>
  );
}

export default App;