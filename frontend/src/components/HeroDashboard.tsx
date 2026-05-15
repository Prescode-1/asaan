import { motion, useScroll, useTransform } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { ResponsiveContainer, Area, AreaChart, LineChart, Line } from "recharts";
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
  const { scrollY } = useScroll();
  
  // Parallax offsets: card 1 moves faster, card 2 slower
  const y1 = useTransform(scrollY, [0, 800], [0, -120]);
  const y2 = useTransform(scrollY, [0, 800], [0, -60]);

  return (
    <>
      {/* Booked appointments - bottom-left */}
      <motion.div
        style={{ y: y1 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="glass-card p-2.5 md:p-4 w-[150px] sm:w-[180px] md:w-[210px] absolute bottom-2 sm:bottom-6 md:bottom-10 lg:bottom-12 -left-2 sm:left-4 md:left-2 lg:-left-2 z-20 float-fast scale-[0.8] sm:scale-100 origin-bottom-left"
      >
        <div className="flex items-center gap-2 text-[9px] md:text-[11px] font-semibold tracking-wider uppercase text-muted-foreground leading-tight">
          <TrendingUp size={10} className="text-primary shrink-0" /> {t.stats.rate}
        </div>
        <p className="mt-1.5 text-2xl md:text-4xl font-display font-bold tracking-tight">62%</p>
        <div className="mt-2 h-8 md:h-12">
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

      {/* Today's pipeline - bottom-right */}
      <motion.div
        style={{ y: y2 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="glass-card p-2.5 md:p-4 w-[140px] sm:w-[170px] md:w-[200px] absolute top-[35%] sm:top-12 md:top-auto md:bottom-28 lg:bottom-24 -right-2 sm:right-4 md:right-2 lg:right-0 z-20 float-slow scale-[0.8] sm:scale-100 origin-right"
      >
        <div className="flex items-center gap-2 text-[9px] md:text-[11px] font-semibold tracking-wider uppercase text-muted-foreground leading-tight">
          <TrendingUp size={10} className="text-primary shrink-0" /> {t.stats.lift}
        </div>
        <p className="mt-1.5 text-2xl md:text-4xl font-display font-bold tracking-tight">184%</p>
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
