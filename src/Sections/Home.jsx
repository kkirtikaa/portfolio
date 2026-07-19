import ParticlesBackground from "../Components/ParticlesBackground";

export default function Home() {
  return (
    <section
      id="home"
      className="w-full h-screen relative bg-black overflow-hidden"
    >
      <ParticlesBackground />

      <div className="absolute inset-0">
        <div
          className="
            absolute -top-32 -left-32
            w-[70vw] sm:w-[500px] md:w-[480px]
            h-[70vw] sm:h-[500px] md:h-[480px]
            max-w-[500px] max-h-[500px]
            rounded-full
            bg-gradient-to-r from-[#320b3f] via-[#8b6f8f] to-[#1f1d2d]
            opacity-30 sm:opacity-20 md:opacity-10
            blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
          "
        ></div>

        <div
          className="
            absolute top-32 -left-4
            w-[70vw] sm:w-[500px] md:w-[480px]
            h-[70vw] sm:h-[500px] md:h-[480px]
            max-w-[500px] max-h-[500px]
            rounded-full
            bg-gradient-to-r from-[#320b3f] via-[#8b6f8f] to-[#1f1d2d]
            opacity-40 sm:opacity-20 md:opacity-10
            blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
          "
        ></div>
      </div>
    </section>
  );
}