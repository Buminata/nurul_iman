import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Search, Compass, BookOpen, Users, Scroll, Heart, ShieldCheck, Info, Moon, Swords, Map } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  { objectId: 1, image: "./sahaba.png", name: "Sahabat Nabi", nameTwo: "أصحاب رسول الله", path: "/companions", icon: Users, color: "from-blue-500/10 to-indigo-500/10" },
  { objectId: 2, image: "./hadith.png", name: "Hadits", nameTwo: "أحاديث", path: "/hadiths", icon: Scroll, color: "from-amber-500/10 to-orange-500/10" },
  { objectId: 3, image: "./Dua.png", name: "Doa", nameTwo: "الدغاء", path: "/dua", icon: Heart, color: "from-rose-500/10 to-pink-500/10" },
  { objectId: 4, image: "./book-icon.png", name: "Ajaran Pokok", nameTwo: "التعالیم الجوهریة", path: "/coreTeachings", icon: ShieldCheck, color: "from-emerald-500/10 to-teal-500/10" },
  { objectId: 5, image: "./qibla.png", name: "Arah Kiblat", nameTwo: "اتجاه القبلة", path: "/qibla", icon: Compass, color: "from-cyan-500/10 to-blue-500/10" },
  { objectId: 6, image: "./allah.png", name: "Asmaul Husna", nameTwo: "أسماء الحسنی", path: "/allahNames", icon: Info, color: "from-purple-500/10 to-fuchsia-500/10" },
  { objectId: 7, image: "./tasbeeh.png", name: "Tasbih", nameTwo: "تسبیح", path: "/tasbeeh", icon: Moon, color: "from-slate-500/10 to-zinc-500/10" },
  { objectId: 8, image: "./battle-icon.png", name: "Perang Islam", nameTwo: "الغزوات الإسلامية", path: "/islamicBattles", icon: Swords, color: "from-red-500/10 to-orange-500/10" },
  { objectId: 9, image: "./kaaba.png", name: "Haji", nameTwo: "حج", path: "/haj", icon: Map, color: "from-neutral-500/10 to-neutral-700/10" },
];

const quranCategory = {
  objectId: 0,
  image: "./Quran.png",
  name: "Baca Al-Quran",
  nameTwo: "اقرأ القرآن",
  path: "/quranCategories",
  icon: BookOpen,
  color: "from-emerald-500/10 to-teal-500/10"
}

function Categories() {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredItems = categories.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
        <h2 className="text-4xl font-black tracking-tighter">Telusuri Kategori</h2>
        <div className="relative w-full md:w-[450px] group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 group-focus-within:text-emerald-500 transition-colors" size={22} />
          <input
            className="w-full bg-neutral-100/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 pl-14 pr-6 py-4 rounded-3xl focus:outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500/40 transition-all placeholder:text-neutral-400 text-lg font-medium"
            type="search"
            placeholder="Cari ilmu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {!searchQuery && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
          <NavLink to={quranCategory.path}>
            <div className={`relative overflow-hidden group p-10 md:p-14 rounded-[3.5rem] theme-card border transition-all hover:shadow-2xl active:scale-[0.995]`}>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="space-y-6">
                  <div className="inline-flex px-4 py-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-emerald-500/20">Recommended</div>
                  <h3 className="text-5xl md:text-7xl font-black leading-none tracking-tighter">{quranCategory.name}</h3>
                  <p className="text-3xl text-emerald-600 dark:text-emerald-400 font-arabic py-2" dir="rtl">{quranCategory.nameTwo}</p>
                  <p className="text-neutral-500 dark:text-neutral-400 max-w-lg text-xl font-medium leading-relaxed">Mulai perjalanan anda mempelajari Al-Quran dengan panduan yang sempurna.</p>
                </div>
                <div className="shrink-0 flex justify-center">
                  <img src={quranCategory.image} className="w-56 h-56 md:w-80 md:h-80 object-contain drop-shadow-2xl transition-transform group-hover:scale-110 duration-700" alt="Quran" />
                </div>
              </div>
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
            </div>
          </NavLink>
        </motion.div>
      )}

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {(searchQuery ? filteredItems : categories).map((item, idx) => (
          <motion.div key={item.objectId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
            <NavLink to={item.path} className="block group h-full">
              <div className={`relative h-full overflow-hidden p-8 rounded-[3rem] theme-card border transition-all hover:border-emerald-500/40 hover:-translate-y-2 hover:shadow-2xl shadow-black/[0.02]`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <div className="relative z-10 space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-neutral-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500 shadow-sm">
                    <item.icon size={32} />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl tracking-tight leading-tight">{item.name}</h4>
                    <p className="text-neutral-500 font-bold font-arabic text-lg opacity-80" dir="rtl">{item.nameTwo}</p>
                  </div>
                </div>
                <div className="absolute -bottom-8 -right-8 transition-transform duration-1000 group-hover:-translate-x-6 group-hover:-translate-y-6 opacity-10 group-hover:opacity-30">
                  <img src={item.image} className="w-32 h-32 object-contain grayscale group-hover:grayscale-0 transition-all" alt="" />
                </div>
              </div>
            </NavLink>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Categories;
