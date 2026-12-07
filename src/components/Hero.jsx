import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import about from "../assets/about.png";

const words = [
  "Frontend Developer",
  "Web Developer",
  "Full-Stack Developer",
  "Sound Engineer",
];
const Hero = () => {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const currentWord = words[index];

    if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
        }
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        if (displayedText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 120);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, index]);
  return (
    <section
      id="home"
      className="lg:min-h-screen text-amber-200 flex items-center
      justify-center relative overflow-hidden pt-32 lg:pt-28 pb-28
      sm:pb-16 px-4 sm:px-6 font-lato"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-50 h-50 sm:w-75 sm:h-75 md:w-100 md:h-100 lg:w-125 lg:h-125 rounded-full
        bg-amber-400/10 blur-3xl pointer-events-none"
      ></div>
      <div
        className="max-w-6xl mx-auto w-full items-center grid grid-cols-1 
        lg:grid-cols-12 gap-8 md:gap-12 z-10"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex justify-center items-center order-1 
          lg:order-0"
        >
          <div
            className="relative w-64 sm:w-72 h-80 sm:h-96 flex items-center 
            justify-center my-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 0.9, scale: 1, rotate: -10 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="absolute rounded-2xl shadow-xl"
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(145deg, #fbbf24, #461901)",
                transform: "translateX(-28px) translateY(18px) rotate(-10deg)",
                zIndex: 1,
                border: "3px solid rgba(0, 128, 128, 0.5)",
                boxShadow: "0 20px 60px rgba(251, 191, 36, 0.5)",
              }}
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 0.9, scale: 1, rotate: -5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute rounded-2xl shadow-xl"
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(145deg, #fbbf24, #461901)",
                transform: "translateX(-14px) translateY(18px) rotate(-5deg)",
                zIndex: 2,
                border: "3px solid rgba(0, 128, 128, 0.5)",
                boxShadow: "0 20px 60px rgba(234, 179, 8, 0.6)",
              }}
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 0.9, scale: 1, y: [0, -8, 0] }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute rounded-2xl shadow-2xl bg-linear-to-br from-teal-400
              to-amber-500 overflow-hidden flex items-end justify-center"
              style={{
                width: "100%",
                height: "100%",
                zIndex: 2,
                border: "3px solid rgba(251, 204, 21, 0.5)",
                boxShadow: "0 20px 60px rgba(251, 204, 21, 0.4)",
              }}
            >
              <motion.img
                src={about}
                alt="About"
                className="w-full h-[88%] object-cover object-top"
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-amber-400/20 via-transparent 
                to-transparent pointer-events-none"
              ></div>
            </motion.div>
          </div>
        </motion.div>
        <div
          className="lg:col-span-7 flex flex-col items-center lg:items-start lg:text-left 
        order-2 lg:order-0"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-teal-300 text-sm sm:text-base lg:text-lg font-medium mb-1 sm:mb-2 
              tracking-wide"
          >
            I am{" "}
            <span className="text-amber-400 font-bold">Rashad Clement</span> and
            welcome to my{" "}
            <span className="text-amber-400 font-bold">portfolio</span>!
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl text-amber-400 font-bold tracking-tight my-2 sm:my-3"
          >
            <div> Software Engineer &</div>
            <div
              className="inline-flex items-center min-h-[1.2em] relative justify-center 
            lg:justify-start"
            >
              <span className="text-teal-400 font-lato font-medium text-3xl lg:text-5xl xl:text-6xl">
                {displayedText}
              </span>
              <span
                className="w-1 h-6 sm:h-8 md:h-10 lg:h-12 bg-amber-400 ml-1 sm:ml-2
              inline-block animate-pulse"
              ></span>
            </div>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-amber-200 text-lg max-w-xl font-light font-lato leading-relaxed my-2
            sm:my-4 px-2 sm:px-0"
          >
            I am a passionate software engineer with a background in audio
            engineering. My journey into web development began when I realized
            the potential of combining my technical skills with my creative
            vision.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap gap-4 sm:gap-5 mt-2 sm:mt-3 justify-center lg:justify-start"
          >
            <a
              href="/src/assets/SWE Resume.pdf"
              className="px-8 py-4 border-2 border-teal-400/80 text-teal-400 font-bold transition-all
              duration-300 rounded-full hover:scale-105 font-lato text-xs sm:text-sm"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-amber-400 text-amber-950 font-bold rounded-full hover:scale-105
            font-lato text-xs sm:text-sm"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="px-8 py-4 border-2 border-amber-400/80 text-amber-400 font-bold transition-all
              duration-300 rounded-full hover:scale-105 font-lato text-xs sm:text-sm"
            >
              My Projects
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
