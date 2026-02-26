import React, { useState, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";
import Menus from "./Menus/Menus";
import { Moon, Sun } from "lucide-react";

const Layout = ({ children }) => {
    const location = useLocation();

    const [theme, setTheme] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("theme") || "dark";
        }
        return "dark";
    });

    useLayoutEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
            root.setAttribute("data-theme", "dark");
        } else {
            root.classList.remove("dark");
            root.setAttribute("data-theme", "light");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === "dark" ? "light" : "dark"));
    };

    const isDark = theme === "dark";

    return (
        <div className="min-h-screen transition-colors duration-500 selection:bg-emerald-500/30">
            {/* Background Decor */}
            <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
                <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-emerald-500/10 blur-[130px] rounded-full opacity-50 dark:opacity-100" />
                <div className="absolute -bottom-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-500/10 blur-[130px] rounded-full opacity-50 dark:opacity-100" />
            </div>

            <Header />

            <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
                <aside className="hidden lg:block w-72 border-r border-neutral-200 dark:border-neutral-800">
                    <Sidebar />
                </aside>

                <main className="flex-1 w-full overflow-hidden relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full h-full max-w-[1400px] mx-auto px-6 py-10 md:px-12"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            {/* Modern Theme Selector */}
            <button
                onClick={toggleTheme}
                className="fixed bottom-28 right-8 lg:bottom-12 lg:right-12 z-[70] flex items-center gap-3 px-6 py-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all text-neutral-800 dark:text-neutral-200 group ring-4 ring-emerald-500/5"
            >
                <div className="relative w-6 h-6">
                    <div className={`absolute inset-0 transition-all duration-500 ${isDark ? 'rotate-0 opacity-100 scale-100' : 'rotate-90 opacity-0 scale-50'}`}>
                        <Sun size={24} className="text-emerald-500 animate-spin-slow" />
                    </div>
                    <div className={`absolute inset-0 transition-all duration-500 ${!isDark ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-50'}`}>
                        <Moon size={24} className="text-blue-500" />
                    </div>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] pt-0.5">
                    {isDark ? "Switch to Light" : "Switch to Dark"}
                </span>
            </button>

            <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm">
                <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-3xl border border-neutral-200 dark:border-neutral-800 rounded-[2.5rem] p-1.5 shadow-2xl">
                    <Menus />
                </div>
            </div>

            <div className="h-28 lg:hidden" />
        </div>
    );
};

export default Layout;
