import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { motion } from "framer-motion";
import { LayoutDashboard, TrendingUp, Users, BookOpen, AlertCircle, RefreshCw } from "lucide-react";

const api = axios.create({ baseURL: "https://api.alquran.cloud/v1" });
const fetchSurahs = async () => {
    const { data } = await api.get("/surah");
    return data.data.slice(0, 12);
};

const DataPanel = () => {
    const { data, isLoading, isError, refetch, isFetching } = useQuery({ queryKey: ["surahs"], queryFn: fetchSurahs });

    return (
        <div className="space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-3">
                    <h1 className="text-5xl font-black tracking-tighter">Panel Data</h1>
                    <p className="text-neutral-500 dark:text-neutral-400 font-medium text-xl text-balance">Monitoring data pembelajaran Al-Quran secara real-time.</p>
                </div>
                <button onClick={() => refetch()} disabled={isFetching} className="flex items-center gap-3 px-8 py-5 bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded-3xl transition-all shadow-xl shadow-emerald-500/10 active:scale-95 disabled:opacity-50">
                    <RefreshCw size={24} className={isFetching ? "animate-spin" : ""} />
                    Refresh Stats
                </button>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatCard icon={BookOpen} label="Total Surah" value="114" sub="Static" color="emerald" />
                <StatCard icon={Users} label="Users" value="1.2M" sub="+12% today" color="blue" />
                <StatCard icon={TrendingUp} label="Interaksi" value="85K" sub="This week" color="purple" />
                <StatCard icon={LayoutDashboard} label="System" value="Live" sub="Running" color="orange" />
            </div>

            <section className="theme-card border p-8 md:p-12 rounded-[3.5rem] shadow-sm">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl font-black">Daftar Surah (Demo API)</h2>
                    <div className="px-5 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-full text-[10px] font-black uppercase tracking-widest text-neutral-500">Live API</div>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="theme-card border p-8 rounded-[2.5rem] animate-pulse h-64 opacity-50" />
                        ))}
                    </div>
                ) : isError ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-rose-500/5 rounded-[3rem] text-rose-500">
                        <AlertCircle size={64} className="mb-4 opacity-70" />
                        <p className="text-xl font-black">Koneksi Gagal</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {data?.map((surah, idx) => (
                            <motion.div key={surah.number} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="theme-card border p-8 rounded-[2.5rem] transition-all hover:-translate-y-2 hover:shadow-2xl hover:border-emerald-500/30 group">
                                <div className="flex justify-between items-start mb-8 tracking-tighter">
                                    <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black text-2xl group-hover:bg-emerald-500 group-hover:text-black transition-all">{surah.number}</div>
                                    <div className="text-right">
                                        <p className="font-bold font-arabic text-2xl text-emerald-500">{surah.name}</p>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-black group-hover:text-emerald-500 transition-colors">{surah.englishName}</h3>
                                <p className="text-neutral-500 mt-2 font-medium">{surah.englishNameTranslation}</p>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

const StatCard = ({ icon: Icon, label, value, sub, color }) => {
    const colors = { emerald: "text-emerald-500", blue: "text-blue-500", purple: "text-purple-500", orange: "text-orange-500" };
    return (
        <div className="theme-card border p-8 rounded-[3rem] flex items-center gap-6 transition-all hover:-translate-y-1.5 hover:shadow-xl">
            <div className={`p-4 rounded-3xl bg-neutral-100 dark:bg-neutral-800 ${colors[color]}`}><Icon size={32} /></div>
            <div>
                <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest leading-none mb-1.5">{label}</p>
                <h4 className="text-4xl font-black tracking-tighter">{value}</h4>
                <p className="text-[11px] font-bold text-neutral-500 mt-1">{sub}</p>
            </div>
        </div>
    );
};

export default DataPanel;
