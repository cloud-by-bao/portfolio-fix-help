import { useRef } from "react";
import Card from "./Card";
import net from "../assets/net.svg";
import code from "../assets/code.png";
import csharp from "../assets/csharp.svg";

const About = () => {
  const containerRef = useRef(null);

  return (
    <section id="about" className="section-spacing c-space">
      <h2 className="text-heading mb-12">About Me</h2>

      {/* 🔧 Grid container for positioning */}
      <div ref={containerRef} className="relative w-full h-[500px]">
        {/* 🧠 Left Card - Text */}
        <div className="absolute left-0 top-0 bg-storm p-6 rounded-xl w-[300px]">
          <p>
            Hi, I'm Ali Sanati <br />
            Over the last 4 years, I developed my frontend and backend dev skills
            to deliver dynamic and software and web applications.
            <br />
            My Selected Projects
          </p>
        </div>

        {/* 🧊 Right Card - Code with floating orbit cards */}
        <div className="absolute left-[320px] top-0 w-[400px] h-[500px]">
          <img src={code} className="w-full h-auto object-contain" />

          {/* Floating Tags */}
          <Card
            style={{ top: "20%", left: "50%", rotate: "10deg" }}
            text="SRP"
            containerRef={containerRef}
          />
          <Card
            style={{ top: "60%", left: "50%", rotate: "-30deg" }}
            text="SOLID"
            containerRef={containerRef}
          />
          <Card
            style={{ top: "40%", left: "60%", rotate: "-15deg" }}
            text="Principles"
            containerRef={containerRef}
          />
          <Card
            style={{ top: "70%", left: "55%" }}
            image={net}
            containerRef={containerRef}
          />
          <Card
            style={{ top: "75%", left: "65%" }}
            image={csharp}
            containerRef={containerRef}
          />
        </div>
      </div>
    </section>
  );
};

export default About;

