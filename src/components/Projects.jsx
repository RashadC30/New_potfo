import React, { useEffect, useRef, useState } from "react";
import work1 from "../assets/work1.png";
import work2 from "../assets/work2.png";
import work3 from "../assets/work3.png";
import work4 from "../assets/work4.png";
import { useInView, motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    id: 1,
    title: "Mr. Weather",
    desc:
      "Engineered a full-stack weather web application using Node.js, Express, and HTML to deliver " +
      "live meteorological updates. Integrated the OpenWeatherMap API via native HTTPS requests to parse " +
      "JSON payloads, dynamically rendering real-time temperatures, condition descriptions, and visual " +
      "weather icons for user-submitted cities.",
    github: "https://github.com/RashadC30/Mr.-Weather_React",
    web: "https://rashadc30.github.io/Mr.-Weather_React/",
    image: work1,
    technologies: ["JavaScript", "React", "HTML", "CSS", "Node"],
  },
  {
    id: 2,
    title: "Movie Booker",
    desc:
      "Engineered a full-stack movie ticket reservation app using Python, Flask, SQLite, and JavaScript." +
      "Built RESTful JSON APIs and an interactive CSS Grid seat map with real-time pricing, enforcing " +
      "composite UNIQUE database constraints and HTTP 409 conflict handling to prevent double-bookings.",
    github: "https://github.com/RashadC30/Movie_booker_app",
    web: "https://movie-booker-app.onrender.com/",
    image: work2,
    technologies: ["Python", "Flask", "SQLite", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 3,
    title: "Virtual Board",
    desc:
      "Engineered a real-time collaborative whiteboard web app using Python, Flask, Flask-SocketIO, " +
      "and HTML5 Canvas. Implemented bidirectional WebSockets to broadcast live brush strokes across sessions, " +
      "hydrate canvas state for new users, and support customizable drawing tools, localStorage saving, " +
      "and PNG export.",
    github: "https://github.com/RashadC30/Virtal_board",
    web: "https://virtal-board.onrender.com/",
    image: work3,
    technologies: [
      "Python",
      "Flask",
      "Flask-SocketIO",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    id: 4,
    title: "The Checklist",
    desc:
      "Developed a responsive task management web application using semantic HTML5 and CSS3. Designed a clean, " +
      "accessible user interface with custom Flexbox layouts, sticky form navigation, interactive item completion states, " +
      "and mobile-first media queries to streamline daily to-do tracking and list management.",
    github: "https://github.com/RashadC30/The_Checklist",
    web: "https://the-checklist.vercel.app/",
    image: work4,
    technologies: ["TypeScript", "Vite", "HTML", "CSS", "Node"],
  },
];

const getItemsPerPages = () => {
  if (typeof window === "undefined") return 3;
  const width = window.innerWidth;
  if (width < 640) return 1;
  if (width < 1024) return 2;
  return 3;
};
const getCardWidth = (itemsPerPage) => {
  if (itemsPerPage === 1) return "100%";
  if (itemsPerPage === 2) return "calc(50% - 12px)";
  return "calc(33.33% - 16px)";
};

const Projects = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPages);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const totalPages = Math.ceil(PROJECTS.length / itemsPerPage);
  const maxIndex = Math.max(0, PROJECTS.length - itemsPerPage);
  const cardWidth = getCardWidth(itemsPerPage);
  const translatePercentage = currentIndex * (100 / itemsPerPage);
  const currentPage = Math.floor(currentIndex / itemsPerPage);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPages());
      setCurrentIndex(0);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setDragOffset(0);
  };
  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setDragOffset(startX - e.clientX);
  };
  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (dragOffset > 50) {
      setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
    } else if (dragOffset < -50) {
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }
    setDragOffset(0);
  };
  const handlePointerCancel = () => {
    setIsDragging(false);
    setDragOffset(0);
  };

  const goToPage = (pageIndex) => {
    setCurrentIndex(pageIndex * itemsPerPage);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
        delay: index * 0.1,
      },
    }),
  };
  return (
    <section
      id="projects"
      ref={sectionRef}
      className="lg:min-h-screen bg-amber-950 text-teal-300 py-24 sm:py-28 lg:py-16 px-4 sm:px-6 font-lato scroll-m-16 
      relative overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 w-64 sm:w-80 lg:w-96 h-64 s:h-80 lg:h-80 bg-amber-400/20
    rounded-full blur-3xl pointer-events-none"
      ></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-10"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-teal-400 font-semibold text-xs sm:text-sm tracking-[0.3em] uppercase mb-2"
          >
            My Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3 }}
            className="text-4xl font-bold bg-linear-to-r from-amber-400 to-teal-600 bg-clip-text text-transparent"
          >
            Featured{" "}
            <span className="bg-linear-to-r from-teal-400 to-amber-500 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3 }}
            className="w-12 sm:w-16 lg:w-20 h-1 bg-amber-400 mx-auto mt-3 rounded-full"
          />
        </motion.div>
        <div
          className="relative overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y select-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerCancel}
        >
          <motion.div
            className="flex gap-6"
            style={{
              transform: `translateX(calc(-${translatePercentage}% + ${-dragOffset}px))`,
              transition: isDragging ? "none" : "transform 0.5s ease-in-out",
            }}
          >
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="shrink-0 group"
                style={{ width: cardWidth }}
              >
                <div
                  className="bg-amber-800/50 backdrop:blur:sm rounded-xl sm:rounded-2xl overflow-hidden 
                 border border-amber-700/30 hover:border-teal-400/50 shadow-lg hover:shadow-lg 
                 hover:shadow-amber-400/10 transition-all duration-300"
                >
                  <div className="relative overflow-hidden h-40 sm:h-40 lg:h-44">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform
                    duration-400 pointer-events-none"
                      draggable="false"
                    />
                    <div
                      className="absolute inset-0 bg-linear-to-t from-amber-950 via-transparent 
                    to-transparent opacity-60"
                    ></div>
                    <div className="absolute top-3 right-3 flex gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferer"
                        className="p-2 bg-amber-900/80
                        backdrop-blur-sm rounded-full hover:bg-amber-400 hover:text-amber-950 transition-all
                        duration-300"
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                      <a
                        href={project.web}
                        target="_blank"
                        rel="noopener noreferer"
                        className="p-2 bg-amber-900/80
                        backdrop-blur-sm rounded-full hover:bg-amber-400 hover:text-amber-950 transition-all
                        duration-300"
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        <FaExternalLinkAlt className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3
                      className="text-base sm:text-lg font-bold mb-2 text-teal-300 group-hover:text-amber-400
                    transition-colors duration-300"
                    >
                      {project.title}
                    </h3>
                    <p className="text-amber-300 group-hover:text-teal-400 text-xs sm:text-sm mb-4 leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 sm:px-2.5 py-1 bg-amber-800/50 text-teal-300 text-[10px] sm:text-xs
                            rounded-full border border-amber-700/30 whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="flex justify-center items-center gap-2 mt-4 sm:mt-5">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToPage(index)}
              aria-label={`Go to page ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentPage === index ? "w-8 bg-teal-400" : "w-2 bg-amber-400"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
