// Contact.jsx

import React, { useState } from "react";
import "./Contact.css";
import axios from "axios";

function Contact ()  {

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const feedbackUser = async (e) => {

    e.preventDefault()

    const feedback = {
      fullname,
      email,
      message
    };

    try {

      const response = await axios.post("http://localhost:4000/contact",
        feedback);

      alert("Thanks for you feedback!");
      setFullname("");
      setEmail("");
      setMessage("");


    } catch (error) {
      alert("Sending feeback!")
      console.log(error);

    }

  }

  return (
    <>
      {/* ================= HERO / CAROUSEL ================= */}

      <section className="hero">
        <div className="overlay"></div>

        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
          alt="banner"
        />

        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>
            We are always ready to help you. Send your feedback and connect
            with us anytime.
          </p>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="contact-section">

        {/* LEFT SIDE */}

        <div className="left-side">

          <h2>Get In Touch</h2>

          <p>
            Contact us for any query, support or feedback. Our team will reply
            to you as soon as possible.
          </p>

          <div className="contact-box">
            <i className="fas fa-phone"></i>
            <span>+92 300 1234567</span>
          </div>

          <div className="contact-box">
            <i className="fas fa-envelope"></i>
            <span>contact@gmail.com</span>
          </div>

          <div className="contact-box">
            <i className="fas fa-location-dot"></i>
            <span>Jamshoro, Sindh, Pakistan</span>
          </div>

          {/* SOCIAL ICONS */}

          <div className="social-icons">

            <a href="/">
              <i className="fab fa-facebook-f"></i>
            </a>

            <a href="/">
              <i className="fab fa-instagram"></i>
            </a>

            <a href="/">
              <i className="fab fa-linkedin-in"></i>
            </a>

            <a href="/">
              <i className="fab fa-whatsapp"></i>
            </a>

            <a href="/">
              <i className="fab fa-twitter"></i>
            </a>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}

        <div className="right-side">

          <h2>Feedback Form</h2>

          <form onSubmit={feedbackUser}>

            <input type="text" placeholder="Your Name" value={fullname} onChange={(e) => setFullname(e.target.value)} required />

            <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

            <input type="text" placeholder="Subject" />

            <textarea
              rows="6"
              placeholder="Write Your Message..." value={message} onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>

            <button type="submit">Send Message</button>

          </form>

        </div>

      </section>

      {/* ================= MAP ================= */}

      <section className="map-section">

        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28973.40152033452!2d67.2801456!3d25.4284704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33b2eaf6b9a51%3A0x87d8df3d3b7d7d4e!2sJamshoro!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>

      </section>

    </>
  );
};

export default Contact;