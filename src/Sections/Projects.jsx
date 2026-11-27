
import { useEffect, useState, useMemo, useRef } from "react";

import expense_tracker from "../assets/expense_tracker.png";
import pexpense from "../assets/pexpense.jpeg";
import meka from "../assets/meka.png";
import pmeka from "../assets/pmeka.jpeg";
import resturant from "../assets/rest_mmg.png";

import {
  useScroll,
  useMotionValueEvent,
  motion,
  AnimatePresence,
} from "framer-motion";

const useIsMobile = (query = "(max-width: 639px)") => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" &&
      window.matchMedia(query).matches
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia(query);

    const handler = (e) => setIsMobile(e.matches);

    mql.addEventListener("change", handler);
    setIsMobile(mql.matches);

    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return isMobile;
};

export default function Projects() {
  const isMobile = useIsMobile();
  const sceneRef = useRef(null);

  const projects = useMemo(
    () => [
      {
        title: "Expense Tracker",
        link: "https://expense.kirtikasharma.me",
        bgcolor: "gray",
        image: isMobile ? pexpense : expense_tracker,
      },
      {
        title: "Meka",
        link: "https://meka.kirtikasharma.me",
        bgcolor: "lightpink",
        image: isMobile ? pmeka : meka,
      },
      {
        title: "Resturant Management System",
        link: "https://kirtika-resturant-system.tech/",
        bgcolor: "black",
        image: resturant,
      },
    ],
    [isMobile]
  );

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const thresholds = projects.map(
    (_, i) => (i + 1) / projects.length
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = thresholds.findIndex((t) => v < t);

    setActiveIndex(
      idx === -1 ? projects.length - 1 : idx
    );
  });

  const activeProject = projects[activeIndex];

  return (
    <section
      id="projects"
      ref={sceneRef}
      className="relative text-white"
      style={{
        height: `${100 * projects.length}vh`,
        backgroundColor: activeProject.bgcolor,
        transition: "background-color 400ms ease",
      }}
    >
      <div className="sticky top-0 flex items-center justify-center h-screen flex-col">

        {/* Heading */}
        <h2
          className={`text-3xl font-semibold z-10 text-center ${
            isMobile ? "mt-4" : "mt-8"
          }`}
        >
          My Work
        </h2>

        {/* Project Preview */}
        <div
          className={`relative w-full flex items-center justify-center ${
            isMobile ? "mt-4" : ""
          }`}
        >
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                activeIndex === idx
                  ? "opacity-100 z-20"
                  : "opacity-0 z-0 sm:z-10"
              }`}
              style={{
                width: "50%",
                maxWidth: "1200px",
              }}
            >
              <AnimatePresence mode="wait">
                {activeIndex === idx && (
                  <motion.h3
                    key={project.title}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    transition={{
                      duration: 0.5,
                      ease: "easeInOut",
                    }}
                    className={`block text-center text-[clamp(1.5rem,2.5vw,10rem)] text-white/95 sm:absolute sm:-top-20 sm:left-[35%] lg:left-[-5%] italic font-semibold ${
                      isMobile ? "-mt-4" : ""
                    }`}
                    style={{
                      zIndex: 5,
                      textAlign: isMobile ? "center" : "left",
                    }}
                  >
                    {project.title}
                  </motion.h3>
                )}
              </AnimatePresence>

              {/* Image Container */}
              <div
                className={`relative w-full overflow-hidden bg-black/20 shadow-2xl md:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7)] ${
                  isMobile
                    ? "mb-6 rounded-lg"
                    : "mb-10 sm:mb-12 rounded-xl"
                } h-[45vh] sm:h-[50vh]`}
                style={{
                  zIndex: 10,
                  transition: "box-shadow 250ms ease",
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover drop-shadow-xl md:drop-shadow-2xl"
                  style={{
                    position: "relative",
                    zIndex: 10,
                    filter:
                      "drop-shadow(0 0 10px rgba(0,0,0,0.65))",
                    transition: "filter 200ms ease",
                  }}
                  loading="lazy"
                />

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    zIndex: 11,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* View Project Button */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 ${
            isMobile ? "bottom-8" : "bottom-8"
          }`}
          style={{ zIndex: 30 }}
        >
          <a
            href={activeProject?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition-all shadow-lg whitespace-nowrap"
            aria-label={`View ${activeProject?.title}`}
          >
            View Project
          </a>
        </div>

      </div>
    </section>
  );
}
