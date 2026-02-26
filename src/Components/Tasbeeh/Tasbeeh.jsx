import { Fingerprint, RotateCcw, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

function Tasbeeh() {
  const [count, setCount] = useState(0);
  const [selectedTasbeeh, setSelectedTasbeeh] = useState({ id: 1, text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ" });
  const scrollRef = useRef(null);

  const handleCount = () => {
    setCount(prev => prev + 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const tasbeehTypes = [
    { id: 1, text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ" },
    { id: 2, text: "الْحَمْدُ للهِ" },
    { id: 3, text: "لا إلهَ إلا اللهُ" },
    { id: 4, text: "اللهُ أكْبَرُ" },
    { id: 5, text: "سُبْحَانَ اللهِ العَظِيمِ وَبِحَمْدِهِ" },
    { id: 6, text: "أستغفر الله" },
    { id: 7, text: "لا حَوْلَ وَلا قُوَّةَ إِلاَّ بِاللهِ" },
    { id: 8, text: "لا إلهَ إلا أنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ" },
    { id: 9, text: "حَسْبُنَا اللّهُ وَنِعْمَ الْوَكِيلُ" },
    { id: 10, text: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ" },
    { id: 11, text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ" },
    { id: 12, text: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا" },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 200 : scrollLeft + 200;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-12 pb-20 max-w-4xl mx-auto">
      <Nav pageName="Tasbih Digital" />

      {/* Main Counter App-like UI */}
      <div className="relative group p-1 bg-gradient-to-br from-emerald-500/20 via-transparent to-emerald-500/10 rounded-[4rem]">
        <div className="bg-white dark:bg-neutral-900 rounded-[3.8rem] p-12 space-y-12 shadow-2xl border border-neutral-100 dark:border-neutral-800">

          {/* Digital Display Area */}
          <div className="space-y-8">
            <div className="relative h-48 rounded-[2.5rem] bg-neutral-900 overflow-hidden flex flex-col items-center justify-center p-8 text-center group/screen shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent)]" />
              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedTasbeeh.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-3xl font-arabic text-emerald-500 leading-relaxed relative z-10"
                  dir="rtl"
                >
                  {selectedTasbeeh.text}
                </motion.p>
              </AnimatePresence>
              <div className="absolute bottom-4 right-4 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500/30">
                Digital Tasbeeh System v2.0
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <motion.span
                key={count}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-8xl md:text-9xl font-black tracking-tighter tabular-nums"
              >
                {count}
              </motion.span>
              <div className="w-16 h-1 bg-emerald-500/20 rounded-full" />
            </div>
          </div>

          {/* Interactive Controls */}
          <div className="flex flex-col items-center gap-12">
            <button
              onClick={handleCount}
              className="w-40 h-40 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-105 active:scale-90 transition-all group/btn relative"
            >
              <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-0 group-hover/btn:opacity-20 group-active/btn:opacity-0" />
              <Fingerprint size={64} className="relative z-10" />
            </button>

            <div className="flex items-center gap-10">
              <button
                onClick={handleReset}
                className="flex flex-col items-center gap-2 group/tool text-neutral-400 hover:text-red-500 transition-colors"
                title="Reset counter"
              >
                <div className="p-4 rounded-2xl bg-neutral-100 dark:bg-neutral-800 group-hover/tool:bg-red-500/10 transition-colors">
                  <RotateCcw size={20} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tasbeeh Selector Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-4">
          <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-neutral-400">
            <Sparkles size={16} />
            Pilih Dzikir
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => scroll('left')} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => scroll('right')} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 px-4 scrollbar-hide snap-x"
        >
          {tasbeehTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedTasbeeh(type)}
              className={`shrink-0 snap-start px-8 py-5 rounded-[2rem] font-arabic text-xl border transition-all ${selectedTasbeeh.id === type.id
                ? "bg-emerald-500 text-white border-emerald-500 shadow-xl shadow-emerald-500/20"
                : "theme-card border-neutral-200 dark:border-neutral-800 hover:border-emerald-500/40"
                }`}
              dir="rtl"
            >
              {type.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tasbeeh;
