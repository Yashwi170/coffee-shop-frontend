import React from "react";
import { motion } from "framer-motion";
import "./Slider.css";

import hero1 from "../assets/3imagecoffee.jpg";
import hero2 from "../assets/4imagecoffee.jpg";
import hero3 from "../assets/5imagecoffee.jpg";
import hero4 from "../assets/7imagecoffee.jpg";
import hero5 from "../assets/6imagcoffee.jpeg";
import hero6 from "../assets/1imagecoffee.webp";
import hero7 from "../assets/2imagecoffee.webp";

function Slider() {
  return (
    <div className="slider-container">
      <motion.div
        className="slider"
        animate={{ x: ["0%", "-100%", "0%"] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <img src={hero1} alt="coffee" />
        <img src={hero2} alt="coffee" />
        <img src={hero3} alt="coffee" />
        <img src={hero4} alt="coffee" />
        <img src={hero5} alt="coffee" />
        <img src={hero6} alt="coffee" />
        <img src={hero7} alt="coffee" />
      </motion.div>
    </div>
  );
}

export default Slider;
