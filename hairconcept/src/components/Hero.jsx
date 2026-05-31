import hairhero from "../assets/herohair12.jpg";
import hairhero2 from "../assets/hairhero22.jpeg";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Hero = () => {
  const slides = [hairhero, hairhero2];
  const [current, setCurrent] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative lg:min-h-screen flex overflow-hidden ">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">

        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={slides[current]}
            alt="Hospital Background"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* LEFT GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#021b15]/95 via-[#022c22]/75 to-black/30" />

        {/* BOTTOM SHADOW */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* GLOW EFFECTS */}
      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-[#22c55e]/20 blur-[140px] rounded-full" />

      <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full" />

      {/* CONTENT */}
      <div className="relative z-10 w-full px-5 pt-40 lg:pt-70 md:px-10 md:pt-30">
        <div className="max-w-7xl mx-auto">

          {/* LEFT CONTENT */}
          <div className="max-w-[260px] sm:max-w-md md:max-w-2xl lg:ml-0 xl:-ml-16">

            {/* HEADING */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl sm:text-4xl md:text-5xl xl:text-7xl font-black text-orange-600 leading-[1.05] tracking-tight mb-4 sm:mb-7 xl:whitespace-nowrap"
            >
              Premium Hair Clinic

              <div className="animate-fadeInLeft delay-200">
                <h1 className="text-2xl sm:text-4xl md:text-5xl xl:text-7xl font-black leading-[1.05] tracking-tight">
                  <span className="text-white">
                    Restore Confidence
                  </span>

                  <br />

                  <span className="text-orange-600">
                    Transform Beauty
                  </span>
                </h1>
              </div>
            </motion.h1>

            {/* SUBTEXT */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[11px] sm:text-sm md:text-xl text-gray-200 leading-relaxed max-w-[240px] sm:max-w-xl mb-4 sm:mb-5"
            >
              World-class hair transplant treatments by board-certified specialists.
              Natural results. Lasting confidence. Your transformation starts here.
            </motion.p>

            {/* BUTTON */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-10"
            >
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-[#c55b22] hover:bg-emerald-400 text-white font-bold px-4 sm:px-8 md:px-10 py-2.5 sm:py-4 md:py-5 rounded-xl md:rounded-2xl text-xs sm:text-base md:text-lg transition-all duration-300 hover:scale-[1.03] shadow-[0_10px_40px_rgba(34,197,94,0.35)]"
              >
                Book Free Consultation →
              </a>
            </motion.div>

            {/* DOTS */}
            <div className="flex items-center gap-3 mt-6">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`transition-all duration-300 rounded-full ${
                    current === index
                      ? "w-8 h-3 bg-orange-500"
                      : "w-3 h-3 bg-white/40"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;