import React from "react";
import Slider from "../components/Slider";
import About from "../components/About";
import Contact from "../components/Contact";

function Home() {
  return (
    <div>
      <Slider />
      <h1 style={{ textAlign: "center", marginTop: "40px", color: "white" }}>
        Where the beans are roasted, and memories are made.
      </h1>

      <p style={{ textAlign: "center", color: "#c9c9c9" }}>
        From elegant ordering to effortless inventory, Cozy Cup delivers refined control.
      </p>

      <About />
      <Contact />
    </div>
  );
}

export default Home;
