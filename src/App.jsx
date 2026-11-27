

import Navbar from "./Components/Navbar";
import Home from "./Sections/Home";
import About from "./Sections/About";
import Skills from "./Sections/Skills";
import Projects from "./Sections/Projects";
import Experience from "./Sections/Experience";
//import Testimonials from "./Sections/Testimonials";
import Contact from "./Sections/Contact";
import Footer from "./Sections/Footer";
import React from "react";
import IntroAnimation from "./Components/IntroAnimation";
import "./index.css";
// import ParticlesBackground from "./Components/ParticlesBackground";
import CustomCursor from "./Components/CustomCursor";

export default function App() {
  const [introDone, setIntroDone] = React.useState(false);

  return (
    <>
      {!introDone && (
        <IntroAnimation onFinish={() => setIntroDone(true)} />
      )}

      {introDone && (
        <div className="relative gradient text-white">
          {/* <ParticlesBackground /> */}
          <CustomCursor />

          <Navbar />
          <Home />
          <About />
          <Skills />
          <Projects />
          <Experience />
          {/* <Testimonials /> */}
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
