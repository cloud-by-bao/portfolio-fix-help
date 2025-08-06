import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/FrameWorks";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-6 md:auto-rows-[20rem] mt-12">
        {/* Grid 1 */}
        <div className="relative flex items-end justify-start p-6 overflow-hidden grid-default-color grid-1 md:col-span-3">
          <img
            src="assets/coding-pov.png"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-40 md:inset-y-10 lg:scale-[2.5]"
            alt="coding pov"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Ali Sanati</p>
            <p className="subtext">
              Over the last 4 years, I developed my frontend and backend dev
              skills to deliver dynamic software and web applications.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>

        {/* Grid 2 */}
        <div className="relative grid-default-color grid-2 md:col-span-3">
          <div
            ref={grid2Container}
            className="relative flex items-center justify-center w-full h-full"
          >
            <p className="absolute bottom-2 left-2 text-4xl text-gray-500 font-bold">
              CODE IS CRAFT
            </p>
            <>
              <Card
                style={{ rotate: "75deg", top: "30%", left: "20%" }}
                text="GRASP"
                containerRef={grid2Container}
              />
              <Card
                style={{ rotate: "-30deg", top: "60%", left: "45%" }}
                text="SOLID"
                containerRef={grid2Container}
              />
              <Card
                style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
                text="Design Patterns"
                containerRef={grid2Container}
              />
              <Card
                style={{ rotate: "-45deg", top: "55%", left: "0%" }}
                text="Design Principles"
                containerRef={grid2Container}
              />
              <Card
                style={{ rotate: "20deg", top: "10%", left: "38%" }}
                text="SRP"
                containerRef={grid2Container}
              />
              <Card
                style={{ rotate: "30deg", top: "70%", left: "70%" }}
                image="assets/logos/csharp-pink.png"
                containerRef={grid2Container}
              />
              <Card
                style={{ rotate: "-45deg", top: "70%", left: "25%" }}
                image="assets/logos/dotnet-pink.png"
                containerRef={grid2Container}
              />
            </>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

