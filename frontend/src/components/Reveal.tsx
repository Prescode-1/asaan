import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  type?: "slide" | "zoom" | "parallax" | "fade";
  delay?: number;
  className?: string;
}

export function Reveal({ children, type = "slide", delay = 0, className = "" }: RevealProps) {
  const ref = useRef(null);
  
  // For scroll-linked transforms (Parallax & Zoom)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"]
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const scaleZoom = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacityLinked = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (type === "parallax") {
    return (
      <motion.div ref={ref} style={{ y: yParallax, opacity: opacityLinked }} className={className}>
        {children}
      </motion.div>
    );
  }

  if (type === "zoom") {
    return (
      <motion.div ref={ref} style={{ scale: scaleZoom, opacity: opacityLinked }} className={className}>
        {children}
      </motion.div>
    );
  }

  if (type === "fade") {
    return (
      <motion.div
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  // Default slide-up (Scroll-triggered transform)
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
