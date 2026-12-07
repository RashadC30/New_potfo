import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  // { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };
  return (
    <div
      className="fixed top-4 sm:top-6 left-0 w-full z-40 flex justify-center
    px-4"
    >
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: "easeOut" }}
        className="bg-amber-950/80 backdrop-blur-md px-4 sm:px-8 py-3
        sm:py-4 rounded-full flex items-center justify-between gap-4
        sm:gap-10 shadow-2xl shadow-amber-950/50 w-full sm:w-auto max-w-7xl"
      >
        <a
          href="#home"
          className="text-lg sm:text-x1 font-black tracking-widest text-teal-400 shrink-0"
        >
          Rashad<span className="text-amber-300">.</span>
        </a>
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link, index) => (
            <a
              href={link.href}
              key={index}
              className="text-sm font-medium text-amber-300 hover:text-teal-400 transition-colors
               duration-300 tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </div>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#contact"
          className="hidden md:inline-block px-5 lg:px-7 py-2.5 lg:py-3 rounded-b-full
        bg-amber-400 text-amber-950 font-medium text-sm hover:bg-teal-300 
        transition-colors shadow-lg shadow-amber-400/20 shrink-0"
        >
          Contact Me
        </motion.a>
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 rounded-lg hover:bg-amber-300/10
            transition-colors"
          aria-label="Toggle Menu"
        >
          <span
            className={`block w-6 h-0.5 bg-teal-400 transition-all duration-300
                ${isOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-amber-400 transition-all duration-300
                ${isOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-teal-400 transition-all duration-300
                ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </button>
      </motion.nav>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="aboslute top-20 sm:top-21 left-4 right-4 bg-amber-950/90 
            backdrop-blur-md rounded-2xl p-6 shadow-2xl shadow-amber-950/50 md:hidden"
          >
            <div className="flex flex-col gap-4 items-center">
              {navLinks.map((link, index) => (
                <a
                  href={link.href}
                  key={index}
                  onClick={closeMenu}
                  className="text-base font-medium text-amber-300 hover:text-teal-400 
                  transition-colors duration-300 tracking-wide w-full text-center py-2 
                  hover:bg-amber-300/5 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                onClick={closeMenu}
                className="w-full px-7 py-2.5 text-sm text-center rounded-full bg-amber-400 
                text-amber-950 font-medium hover:bg-teal-300 transition-colors shadow-lg
                shadow-amber-400/20 mt-2"
              >
                Contact Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
