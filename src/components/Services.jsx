import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const Services = () => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  const services = [
    {
      id: 1,
      title: "Web Development",
      desc: "",
    },
  ];

  return <section id="services" ref={ref} className=""></section>;
};

export default Services;
