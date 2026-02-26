import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-neutral-900 dark:bg-black border border-neutral-800 shadow-2xl">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />
        <img
          src="./hero-background-new.png"
          alt="Hero Background"
          className="w-full h-full object-cover object-center opacity-70 transition-transform duration-1000 hover:scale-110"
        />
      </div>

      <div className="relative z-20 px-8 py-20 md:px-16 md:py-32 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-widest mb-8 shadow-lg shadow-emerald-500/10"
        >
          <Sparkles size={14} className="animate-pulse" />
          Platform Edukasi Islami Berbasis AI
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter"
        >
          Eksplorasi Kedalaman <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500">
            Pengetahuan Islami
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 text-neutral-300 text-xl leading-relaxed max-w-2xl font-medium opacity-90"
        >
          Selamat datang di Nurul Iman. Bersama kami, perdalam pemahaman Anda tentang Al-Quran, kisah Sahabat Nabi, dan khazanah sejarah Islam dalam satu platform modern yang elegan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex flex-wrap gap-5"
        >
          <button className="group flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 px-10 py-5 rounded-[1.25rem] font-black text-lg transition-all hover:shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:-translate-y-1 active:translate-y-0">
            Mulai Belajar
            <ArrowRight size={22} className="transition-transform group-hover:translate-x-2" />
          </button>

          <button className="px-10 py-5 rounded-[1.25rem] font-black text-lg border-2 border-white/10 hover:border-white/30 hover:bg-white/5 text-white transition-all backdrop-blur-sm">
            Pelajari Fitur
          </button>
        </motion.div>
      </div>

      {/* Modern Light Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px] translate-y-1/2 pointer-events-none" />
    </section>
  );
}

export default Hero;
