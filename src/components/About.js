import React from "react";
import about from "../assets/coffeeservingperson.jpg";
import "./About.css";

function About() {
  return (
    <div className="about-section">
      <div className="about-text">
        <h2>About Us</h2>
        <p>
          At Cozy Cup, our mission is to empower distinguished cafés with elegant,
cutting-edge management solutions. We believe that every exceptional cup
deserves an equally exceptional system behind it. Our platform brings
precision, clarity, and sophistication to your daily operations, allowing
you to focus on crafting remarkable coffee and unforgettable guest
experiences. With Cozy Cup, your café runs seamlessly — with luxury in
every detail.
        </p>
      </div>

      <img src={about} alt="barista" className="about-img" />
    </div>
  );
}

export default About;
