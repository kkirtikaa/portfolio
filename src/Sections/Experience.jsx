
import { useEffect, useState, useMemo, useRef } from "react";

import {
  motion,
  useTransform,
  useScroll,
} from "framer-motion";

const experience = [
  {
    role: "Web Developer Intern",
    company: "Central Electronics Limited",
    duration: "8 weeks",
    description:
      "Developed and enhanced a web-based expense management application using React.js and Node.js, focusing on employee expense tracking, bill management, and frontend functionality.",
  },
  {
    role: "B.Tech Student",
    company: "ABES Institute of Technology",
    duration: "2023 - 2027",
    description:
      "Currently pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence.",
  },
];

function ExperienceItem({
  exp,
  idx,
  start,
  end,
  scrollYProgress,
  layout,
}) {
  const scale = useTransform(
    scrollYProgress,
    [start, end],
    [0.5, 1]
  );

  const opacity = useTransform(
    scrollYProgress,
    [start, end],
    [0, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [start, end],
    [30, 0]
  );

  const x = useTransform(
    scrollYProgress,
    [start, end],
    [-30, 0]
  );

  if (layout === "desktop") {
    return (
      <div className="relative flex-1 flex justify-center min-w-0">

        {/* Timeline Dot */}
        <motion.div
          className="absolute -top-[13px] z-20 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.1)]"
          style={{ scale, opacity }}
        />

        {/* Connector */}
        <motion.div
          className={`absolute w-[2px] h-12 bg-white/40 ${
            idx % 2 === 0 ? "bottom-full" : "top-0"
          }`}
          style={{ opacity }}
        />

        {/* Experience Card */}
        <motion.article
          className={`absolute w-[320px] min-h-[220px] p-7 bg-gray-900/90 backdrop-blur border border-gray-700/70 rounded-xl shadow-lg ${
            idx % 2 === 0
              ? "bottom-12"
              : "top-12"
          }`}
          style={{ opacity, y }}
        >
          <h3 className="text-xl font-semibold mb-2">
            {exp.role}
          </h3>

          <p className="text-sm text-gray-400 mb-4">
            {exp.company} | {exp.duration}
          </p>

          <p className="text-sm leading-7 text-gray-300 break-words">
            {exp.description}
          </p>
        </motion.article>

      </div>
    );
  }

  return (
    <div className="relative flex items-start">

      {/* Timeline Dot */}
      <motion.div
        className="absolute -left-[46px] top-4 z-20 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.1)]"
        style={{ scale, opacity }}
      />

      {/* Mobile Card */}
      <motion.article
        className="w-full min-h-[190px] p-6 bg-gray-900/90 backdrop-blur border border-gray-700/70 rounded-xl shadow-lg"
        style={{ opacity, x }}
      >
        <h3 className="text-lg font-semibold mb-2">
          {exp.role}
        </h3>

        <p className="text-sm text-gray-400 mb-4">
          {exp.company} | {exp.duration}
        </p>

        <p className="text-sm leading-6 text-gray-300 break-words">
          {exp.description}
        </p>
      </motion.article>

    </div>
  );
}

export default function Experience() {
  const sceneRef = useRef(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(
    () =>
      experience.map((_, i) => (i + 1) / experience.length),
    []
  );

  const lineSize = useTransform(
    scrollYProgress,
    (v) => `${v * 100}%`
  );

  return (
    <section
      id="experience"
      ref={sceneRef}
      className="relative bg-black text-white py-24"
    >

      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-28">
        Experience
      </h2>

      <div className="flex items-center justify-center px-6 pb-20">

        {/* DESKTOP TIMELINE */}
        {!isMobile && (
          <div className="relative w-full max-w-7xl">

            {/* Horizontal Line */}
            <div className="relative h-[6px] bg-white/15 rounded-full">

              <motion.div
                className="absolute top-0 left-0 h-full bg-white rounded-full"
                style={{ width: lineSize }}
              />

            </div>

            {/* Experience Items */}
            <div className="relative flex mt-0 h-[420px]">

              {experience.map((exp, idx) => (
                <ExperienceItem
                  key={idx}
                  exp={exp}
                  idx={idx}
                  start={
                    idx === 0
                      ? 0
                      : thresholds[idx - 1]
                  }
                  end={thresholds[idx]}
                  scrollYProgress={scrollYProgress}
                  layout="desktop"
                />
              ))}

            </div>

          </div>
        )}

        {/* MOBILE TIMELINE */}
        {isMobile && (
          <div className="relative w-full max-w-md">

            {/* Vertical Line */}
            <div className="absolute top-0 left-0 w-[6px] h-full bg-white/15 rounded-full">

              <motion.div
                className="absolute top-0 left-0 w-full bg-white rounded-full"
                style={{ height: lineSize }}
              />

            </div>

            {/* Experience Items */}
            <div className="relative flex flex-col gap-12 ml-12 pb-20">

              {experience.map((exp, idx) => (
                <ExperienceItem
                  key={idx}
                  exp={exp}
                  idx={idx}
                  start={
                    idx === 0
                      ? 0
                      : thresholds[idx - 1]
                  }
                  end={thresholds[idx]}
                  scrollYProgress={scrollYProgress}
                  layout="mobile"
                />
              ))}

            </div>

          </div>
        )}

      </div>

    </section>
  );
}
