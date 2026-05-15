import { motion } from "framer-motion";
import growthChart from "@/assets/growth-chart.webp";

export function HeroDashboard() {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1.4, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <img
          src={growthChart}
          alt="Growth Chart"
          className="w-[140%] max-w-none h-auto object-contain mix-blend-multiply filter contrast-125 brightness-110 drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
        />
      </motion.div>
    </div>
  );
}
