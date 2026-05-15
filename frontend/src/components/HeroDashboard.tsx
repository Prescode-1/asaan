import { motion } from "framer-motion";
import growthChart from "@/assets/growth-chart.webp";

export function HeroDashboard() {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1.1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <img
          src={growthChart}
          alt="Growth Chart"
          className="w-[110%] h-auto object-contain mix-blend-multiply filter contrast-125 brightness-110 drop-shadow-2xl"
        />
      </motion.div>
    </div>
  );
}
