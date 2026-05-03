import { motion } from "framer-motion";
import { Calendar, TrendingUp } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Area, AreaChart } from "recharts";
import { useLang } from "@/i18n/LangContext";

const sales = [
  { v: 12 },
  { v: 18 },
  { v: 14 },
  { v: 26 },
  { v: 22 },
  { v: 34 },
  { v: 30 },
  { v: 42 },
  { v: 38 },
  { v: 52 },
];

const orders = [{ v: 4 }, { v: 8 }, { v: 6 }, { v: 12 }, { v: 10 }, { v: 16 }, { v: 14 }];

export function HeroDashboard() {
  const { t } = useLang();

  return (
    <>
      {/* Booked appointments — bottom-left */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="glass-card p-3 md:p-4 w-[180px] sm:w-[200px] md:w-[210px] absolute bottom-4 sm:bottom-6 md:bottom-12 left-3 sm:left-4 md:-left-2 z-20 float-fast"
      >
        <div className="flex items-center gap-2 text-[10px] md:text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
          <TrendingUp size={12} className="text-primary" /> {t.hero.dashboard.booked}
        </div>
        <p className="mt-1 text-2xl md:text-3xl font-display font-bold tracking-tight">258</p>
        <p className="text-[10px] md:text-[11px] text-muted-foreground">{t.hero.dashboard.vs}</p>
        <div className="mt-2 h-10 md:h-12">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sales}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.83 0.16 85)" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="oklch(0.83 0.16 85)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke="oklch(0.55 0.13 70)"
                strokeWidth={2}
                fill="url(#g1)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Today's pipeline — bottom-right (offset above the previous one) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="glass-card p-3 md:p-4 w-[170px] sm:w-[190px] md:w-[200px] absolute top-3 sm:top-4 md:top-auto md:bottom-24 right-3 sm:right-4 md:right-0 z-20 float-slow"
      >
        <div className="flex items-center gap-2 text-[10px] md:text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
          <Calendar size={12} className="text-primary" /> {t.hero.dashboard.pipeline}
        </div>
        <p className="mt-1 text-2xl md:text-3xl font-display font-bold tracking-tight">€12.5k</p>
        <p className="text-[10px] md:text-[11px] text-muted-foreground">
          {t.hero.dashboard.qualified}
        </p>
        <div className="mt-2 h-9 md:h-10">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={orders}>
              <Line
                type="monotone"
                dataKey="v"
                stroke="oklch(0.55 0.13 70)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </>
  );
}
