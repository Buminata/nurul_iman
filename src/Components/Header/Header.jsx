import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, Bell, Search, HelpCircle, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Notifications from "../Notifications/Notifications";
import "./Header.css";

function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-[60] w-full glass-header py-4 transition-all duration-300 ${scrolled ? "shadow-lg shadow-black/5" : "border-transparent"}`}>
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between gap-6 md:gap-10">
          <div className="flex items-center gap-5">
            <button
              className="lg:hidden p-2.5 bg-neutral-100 dark:bg-neutral-800 rounded-xl transition-colors text-neutral-600 dark:text-neutral-400"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <NavLink to="/" className="flex items-center gap-3.5 group">
              <div className="relative">
                <img className="w-10 h-10 rounded-xl transition-all group-hover:rotate-6 duration-300 shadow-md shadow-emerald-500/10" src="./nurul_iman_logo.png" alt="Logo" />
                <div className="absolute inset-0 bg-emerald-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex flex-col">
                <span className="hidden sm:inline-block text-xl font-black tracking-tighter text-neutral-900 dark:text-white transition-colors">
                  Nurul Iman <Sparkles size={14} className="inline-block text-emerald-500 mb-1" />
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold text-emerald-500 uppercase tracking-widest leading-none">
                  Edukasi Islami
                </span>
              </div>
            </NavLink>
          </div>

          <div className="hidden md:flex flex-1 max-w-2xl relative group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 group-focus-within:text-emerald-500 transition-colors" />
            <input
              className="w-full bg-neutral-100 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 pl-11 pr-5 py-3 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/40 transition-all placeholder:text-neutral-500 font-medium"
              type="text"
              placeholder="Cari pengetahuan Islami..."
            />
          </div>

          <div className="flex items-center gap-4">
            <NavLink to="/helpCenter" className="hidden sm:flex items-center gap-2 text-sm font-bold text-neutral-500 dark:text-neutral-400 hover:text-emerald-500 transition-colors">
              <HelpCircle size={18} />
              Bantuan
            </NavLink>
            <button
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl transition-all group shadow-sm"
            >
              <Bell size={20} className="text-neutral-500 dark:text-neutral-400 group-hover:text-emerald-500 transition-colors" />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-neutral-950" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-neutral-950 p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-10 text-neutral-900 dark:text-white">
                <div className="flex items-center gap-3">
                  <img className="w-8 h-8 rounded-lg" src="./nurul_iman_logo.png" alt="" />
                  <span className="font-black text-xl">Nurul Iman</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full">
                  <X size={24} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {notificationsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setNotificationsOpen(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-lg">
              <Notifications closePage={() => setNotificationsOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
