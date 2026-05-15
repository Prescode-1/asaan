import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, CheckCircle2, User, Wifi, Battery, Signal } from "lucide-react";

export function HeroIphoneMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const runSequence = () => {
      setStep(0);
      timeoutId = setTimeout(() => {
        setStep(1); // Notification
        timeoutId = setTimeout(() => {
          setStep(2); // Scroll
          timeoutId = setTimeout(() => {
            setStep(3); // Meeting block appears
            timeoutId = setTimeout(runSequence, 3500);
          }, 1000);
        }, 2500);
      }, 1000);
    };
    runSequence();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="flex justify-center items-center h-[440px] sm:h-[480px] md:h-[540px] lg:h-[480px] xl:h-[560px]">
      <div className="relative w-[320px] h-[640px] perspective-[1000px] scale-[0.7] sm:scale-[0.75] md:scale-[0.85] lg:scale-[0.75] xl:scale-[0.9] origin-center">
      <motion.div
        animate={{ 
          y: [0, -10, 0],
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="w-full h-full rounded-[3rem] border-[10px] border-[#D4AF37] bg-black shadow-2xl overflow-hidden relative"
      >
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-50 flex items-center justify-center shadow-md">
          <div className="w-10 h-1 bg-white/10 rounded-full" />
        </div>

        {/* iOS Status Bar */}
        <div className="absolute top-0 inset-x-0 h-12 z-40 px-6 pt-[14px] flex justify-between items-start pointer-events-none text-black">
          <span className="text-[11px] font-bold tracking-tight">14:00</span>
          <div className="flex items-center gap-1.5 opacity-80">
            <Signal size={12} strokeWidth={2.5} />
            <Wifi size={12} strokeWidth={2.5} />
            <Battery size={14} strokeWidth={2} />
          </div>
        </div>


        {/* iOS Notification */}
        <AnimatePresence>
          {step === 1 && (
            <motion.div
              initial={{ y: -100, opacity: 0, scale: 0.8 }}
              animate={{ y: 45, opacity: 1, scale: 1 }}
              exit={{ y: -100, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute top-0 left-3 right-3 z-40 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/20"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <User size={16} className="text-foreground" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-black uppercase tracking-widest mb-[2px]">CRM System</p>
                  <p className="text-xs font-bold text-black leading-tight">Neuer Lead qualifiziert</p>
                  <p className="text-[10px] text-black/60 mt-[2px]">Kontaktdaten hinzugefügt.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* App Content */}
        <div className="h-full bg-[#fdfaf5] pt-14 px-4 overflow-hidden flex flex-col relative z-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-display text-[#1a1a1a]">Kalender</h2>
            <div className="h-8 w-8 rounded-full bg-white border border-border flex items-center justify-center shadow-sm">
              <Calendar size={14} className="text-muted-foreground" />
            </div>
          </div>

          {/* Week View Strip */}
          <div className="flex justify-between items-center mb-5 px-1">
            {['MO', 'DI', 'MI', 'DO', 'FR'].map((day, i) => {
              const date = 14 + i;
              const isToday = day === 'DI';
              return (
                <div key={day} className={`flex flex-col items-center justify-center w-9 h-11 rounded-xl ${isToday ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground'}`}>
                  <span className={`text-[9px] font-bold ${isToday ? 'text-primary-foreground/90' : ''}`}>{day}</span>
                  <span className={`text-sm font-bold ${isToday ? 'text-primary-foreground' : 'text-foreground/80'}`}>{date}</span>
                </div>
              );
            })}
          </div>


          {/* Scrollable Area */}
          <motion.div 
            animate={{ y: step >= 2 ? -180 : 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 pb-20"
          >
            {/* Vormittag Section */}
            <div className="space-y-3 opacity-40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Vormittag</p>
              <div className="h-16 rounded-2xl bg-white border border-border p-3">
                <div className="h-2 w-1/2 bg-muted rounded-full mb-2" />
                <div className="h-2 w-1/3 bg-muted/50 rounded-full" />
              </div>
              <div className="h-16 rounded-2xl bg-white border border-border p-3">
                <div className="h-2 w-2/3 bg-muted rounded-full mb-2" />
                <div className="h-2 w-1/4 bg-muted/50 rounded-full" />
              </div>
              <div className="h-20 rounded-2xl bg-white border border-border p-3">
                <div className="h-2 w-2/3 bg-muted rounded-full mb-2" />
                <div className="h-2 w-1/4 bg-muted/50 rounded-full" />
              </div>
            </div>

            {/* Nachmittag Section */}
            <div className="pt-2">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3">Nachmittag</p>
              
              <div className="relative min-h-[100px]">
                {/* Empty State placeholder before meeting arrives */}
                <div className={`absolute inset-0 rounded-2xl border-2 border-dashed border-primary/20 transition-opacity duration-300 flex items-center justify-center ${step >= 3 ? 'opacity-0' : 'opacity-100'}`}>
                  <span className="text-xs text-primary/40 font-medium">Verfügbar</span>
                </div>

                {/* The Golden B2B Meeting Block */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 10 }}
                  animate={{ 
                    scale: step >= 3 ? 1 : 0.9, 
                    opacity: step >= 3 ? 1 : 0,
                    y: step >= 3 ? 0 : 10
                  }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                  className="absolute inset-0 rounded-2xl bg-primary shadow-xl p-4 flex flex-col justify-between overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-foreground/70 tracking-wide">14:00 - 15:00</span>
                      <CheckCircle2 size={14} className="text-foreground" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mt-2">B2B-Strategiegespräch</h3>
                  </div>
                  <div className="relative z-10 flex -space-x-2 mt-2">
                    <div className="h-6 w-6 rounded-full border-2 border-primary bg-white/30" />
                    <div className="h-6 w-6 rounded-full border-2 border-primary bg-white/50" />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Later Items */}
            <div className="space-y-3 opacity-20 pt-4">
              <div className="h-16 rounded-2xl bg-white border border-border p-3">
                <div className="h-2 w-1/2 bg-muted rounded-full mb-2" />
                <div className="h-2 w-1/3 bg-muted/50 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-50" />
      </motion.div>
    </div>
    </div>
  );
}
