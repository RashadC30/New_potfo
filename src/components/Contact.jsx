import { useInView, motion } from "framer-motion";
import { useRef, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaEnvelope, FaMapMarkedAlt } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("https://formspree.io/f/xpprzeja", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus({
          type: "success",
          message:
            "Message has been successfully sent. I will get back to you at " +
            "my earliest convenience.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: "I'm sorry, there was a misfire. Could you try again?",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "yosh3655@gmail.com",
      link: "mailto:yosh3655@gmail.com",
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: "+1(657) 222-7612",
      link: "tel:+16572227612",
    },
    {
      icon: FaMapMarkedAlt,
      label: "Location",
      value: "United States",
      link: "#",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      },
    },
  };
  return (
    <section
      id="contact"
      className="min-h-screen bg-amber-950 text-teal-300 py-16 px-6 font-lato
    scroll-m-16 relative overflow-hidden"
      ref={ref}
    >
      <div
        className="absolute top-1/3 left-0 w-80 h-80 bg-amber-400/25 rounded-full
        blur-3xl pointer-events-none"
      ></div>
      <div
        className="absolute bottom-1/3 right-0 w-96 h-80 bg-amber-400/20 rounded-full
        blur-3xl pointer-events-none"
      ></div>
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-teal-400 font-semibold text-sm"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl text-amber-300/85 sm:text-5xl font-bold"
          >
            Contact {"  "}
            <span
              className="bg-linear-to-r from-teal-400 to-amber-500 bg-clip-text
            text-transparent"
            >
              Me
            </span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-24 h-1 bg-teal-400 mx-auto mt-4 rounded-full"
          ></motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-2 mt-4 gap-10 items-start"
          >
            <motion.div variants={itemVariants} className="space-y-5">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={index}
                    href={info.link}
                    target={info.label === "Location" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    variants={itemVariants}
                    whileHover={{
                      x: 8,
                      transition: { type: "spring", stiffness: 300 },
                    }}
                    className="flex items-center gap-4 p-4 bg-amber-800/30 
                            backdrop-blur-sm rounded-2xl border border-teal-700/60
                            hover:border-amber-400/50 transition-all duration-300
                            group"
                  >
                    <div
                      className="p-3 bg-amber-400/10 rounded-xl transition-colors 
                    group-hover:bg-amber-400/20 duration-300"
                    >
                      <Icon className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <p
                        className="text-amber-300 text-xs group-hover:text-teal-400
                      transition-colors duration-300"
                      >
                        {" "}
                        {info.label}{" "}
                      </p>
                      <p
                        className="text-sm font-medium group-hover:text-amber-400
                      transition-colors duration-300"
                      >
                        {" "}
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>
            <motion.div variants={itemVariants}>
              <form
                onSubmit={handleSubmit}
                className="bg-amber-800/30 backdrop-blur-sm
              rounded-2xl p-6 border border-teal-700/30 shadow-lg"
              >
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-teal-300 mb-1.5"
                    >
                      {/* Name */}
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-amber-900/50
                    border border-teal-700/30 rounded-xl text-teal-300 text-sm
                    placeholder-teal-500/55 focus:outline-none focus:border-amber-400/50
                    transition-colors duration-300"
                      placeholder="Rashad Clement"
                    />
                    <div>
                      {/* Email */}
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-teal-300 mb-1.5"
                      >
                        Email Here
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-amber-900/50
                        border border-teal-700/30 rounded-xl text-teal-300 text-sm
                        placeholder-teal-500/55 focus:outline-none focus:border-amber-400/50
                        transition-colors duration-300"
                        placeholder="youremail@gmail.com"
                      />
                    </div>
                    <div>
                      {/* Message */}
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-teal-300 mb-1.5"
                      >
                        Message Me
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-4 py-3 bg-amber-900/50
                        border border-teal-700/30 rounded-xl text-teal-300 text-sm
                        placeholder-teal-500/55 focus:outline-none focus:border-amber-400/50
                        transition-colors duration-300"
                        placeholder="What can I do to be of assistance?"
                      />
                    </div>
                    {status.message && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-3 rounded-xl text-sm ${
                          status.type === "success"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : "bg-red-500/30 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {status.message}
                      </motion.div>
                    )}
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-amber-400 text-teal-600 hover:text-amber-600 font-bold rounded-xl
                      text-sm hover:bg-teal-400 transition-all duration-300 shadow-lg shadow-amber-400/20
                      disabled:opacity-50 disabled:cursor-not-allowed mt-3"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <AiOutlineLoading3Quarters className="animate-spin h-6 w-6 text-violet-500" />
                          Sending...
                        </span>
                      ) : (
                        "Send Message"
                      )}
                    </motion.button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
