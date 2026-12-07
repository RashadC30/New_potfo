import { useInView, motion } from "framer-motion";
import { button } from "framer-motion/client";
import { Key } from "lucide-react";
import React, { useRef, useState } from "react";
import {
  FaCode,
  FaJs,
  FaReact,
  FaHtml5,
  FaNodeJs,
  FaPython,
  FaGit,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiSqlite, SiMongodb, SiGitlab } from "react-icons/si";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [activeCategory, setActiveCategory] = useState("frontend");

  const skillCategories = {
    frontend: {
      name: "Frontend",
      icon: FaCode,
      skills: [
        { name: "JavaScript", icon: FaJs, color: "#f7df1f" },
        { name: "React", icon: FaReact, color: "#61dafb" },
        { name: "HTML", icon: FaHtml5, color: "#e34c26" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#264de4" },
      ],
    },
    backend: {
      name: "Backend",
      icon: FaCode,
      skills: [
        { name: "Python", icon: FaPython, color: "#3776ab" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" },
        { name: "SQLite", icon: SiSqlite, color: "#336791" },
        { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      ],
    },
    tools: {
      name: "Tools",
      icon: FaCode,
      skills: [
        { name: "Git", icon: FaGit, color: "#f05033" },
        { name: "GitHub", icon: FaGithub, color: "#24292e" },
        { name: "GitLab", icon: SiGitlab, color: "#fc6d26" },
      ],
    },
  };
  const filteredSkills = skillCategories[activeCategory]?.skills || [];
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };
  const itemVariants = {
    hidden: { y: 25, opacity: 0, scale: 0.8 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };
  return (
    <section
      id="skills"
      ref={ref}
      className="lg:min-h-screen text-teal-300
    py-24 lg:py-28 px-4 sm:px-6 font-lato scroll-m-12 relative overflow-hidden"
    >
      <div
        className="absolute top-1/3 right-0 w-44 h-44 lg:w-96 lg:h-80 bg-amber-400/20
        rounded-full blur-3xl pointer-events-none"
      ></div>
      <div
        className="absolute bottom-1/3 left-0 w-44 h-44 lg:w-96 lg:h-80 bg-amber-400/25
        rounded-full blur-3xl pointer-events-none"
      ></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          intial={{ opacity: 0, y: -25 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.p
            intial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-amber-400 font-semibold text-xs sm:text-sm tracking-[0.3em]
            sm:tracking-[0.4em] uppercase mb-3"
          >
            My Expertise
          </motion.p>

          <motion.h2
            intial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
          >
            Skills &{" "}
            <span className="bg-linear-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Technologies
            </span>
          </motion.h2>
          <motion.div
            intial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-20 sm:w-24 h-1 bg-amber-400 mx-auto mt-4 rounded-full"
          ></motion.div>
        </motion.div>
        <motion.div
          intial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-12"
        >
          {Object.entries(skillCategories).map(([index, category]) => {
            const CategoryIcon = category.icon;

            return (
              <button
                key={index}
                onClick={() => setActiveCategory(index)}
                className={`px-5 sm:px-6 py-2.5 rounded-full font-medium text-sm
                    transition-all duration-300 flex items-center gap-2 ${
                      activeCategory === index
                        ? `bg-amber-400 text-amber-950 shadow-lg shadow-amber-400/40`
                        : `bg-amber-800/50 text-teal-400 hover:bg-amber-700/50
                        hover-text-amber border border-amber-700/20`
                    }`}
              >
                {category.name}
              </button>
            );
          })}
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
        >
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 350 },
                }}
                className="group relative bg-amber-800/35 backdrop-blur-sm rounded-2xl p-6 sm:p-7 
                    lg:p-8 min-h-41.50 sm:min-h-48 lg:min-h-50 flex flex-col items-center justify-center 
                    gap-4 border border-amber-700/35 hover:border-amber-400 shadow-lg 
                    hover:shadow-amber-400/15 transition-all duration-300 cursor-pointer overflow-hidden"
                style={{
                  background: `linear-gradient(145deg, rgba(94, 234, 212, 1),
                      rgba(198, 101, 8, 0.5))`,
                }}
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover::opacity-100
                transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50%, 50%, ${skill.color}15, transparent 70%)`,
                  }}
                />
                <div
                  className="text-5xl sm:text-6xl transition-transform duration-300 
                    group-hover: scale-110 relative z-10"
                  style={{ color: skill.color }}
                >
                  <Icon />
                </div>
                <p
                  className="text-amber-300 text-sm sm:text-base font-medium text-center relative
                z-10 group-hover:text-amber-950 tranition-colors duration-300"
                >
                  {skill.name}
                </p>
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-amber-400
                group-hover:w-2/3 transition-all duration-300 rounded-full"
                ></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
