import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export function ThreeDGrowthChart() {
  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-1000">
      <motion.div
        initial={{ opacity: 0, rotateY: -20, rotateX: 10, scale: 0.9 }}
        animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-full max-w-[500px] aspect-video"
      >
        {/* The 3D Grid Floor */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary-soft)_0%,transparent_70%)] opacity-20"
          style={{ transform: "rotateX(60deg) translateY(50px) translateZ(-50px)" }}
        />

        {/* Floating Main Chart Path */}
        <svg
          viewBox="0 0 400 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_20px_50px_rgba(235,189,103,0.3)]"
        >
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.55 0.13 70)" />
              <stop offset="100%" stopColor="oklch(0.83 0.16 85)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Shadow Line (for depth) */}
          <motion.path
            d="M 20 180 Q 100 170 150 120 T 250 80 T 380 20"
            stroke="oklch(0.18 0.025 60)"
            strokeWidth="4"
            strokeOpacity="0.05"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{ transform: "translateY(15px) translateX(10px)" }}
          />

          {/* Main Growth Path */}
          <motion.path
            d="M 20 180 Q 100 170 150 120 T 250 80 T 380 20"
            stroke="url(#line-gradient)"
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Data Points */}
          {[
            { x: 20, y: 180 },
            { x: 150, y: 120 },
            { x: 250, y: 80 },
            { x: 380, y: 20 },
          ].map((p, i) => (
            <motion.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="6"
              fill="oklch(0.83 0.16 85)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.4 }}
              className="drop-shadow-lg"
            />
          ))}
        </svg>

        {/* Floating Widgets around the chart */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 -right-4 glass-card p-3 shadow-glow"
        >
          <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest">
            <TrendingUp size={12} /> Revenue
          </div>
          <div className="text-xl font-display font-black text-foreground">+184%</div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-6 -left-8 glass-card p-3 shadow-card"
        >
          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            Meetings
          </div>
          <div className="text-xl font-display font-black text-foreground">62%</div>
        </motion.div>

        {/* Animated Particles for depth */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-primary/40"
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                z: -50 
              }}
              animate={{ 
                y: [null, "-=100"],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 3 + Math.random() * 2, 
                repeat: Infinity,
                delay: Math.random() * 3
              }}
            />
          ))}
        </div>
      </motion.div>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  );
}
