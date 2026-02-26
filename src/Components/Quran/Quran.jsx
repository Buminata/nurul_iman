import { NavLink } from "react-router-dom";
import { Book, Layers, List, Bookmark } from "lucide-react";
import Nav from "../Navbar/Nav";

const QuranCategories = () => {
  const qCategories = [
    { id: 0, name: "Baca Al-Quran", path: "/readQuran", icon: Book, color: "from-emerald-500/10 to-teal-500/10" },
    { id: 1, name: "Juz", path: "/juz", icon: Layers, color: "from-blue-500/10 to-indigo-500/10" },
    { id: 2, name: "Surah", path: "/sura", icon: List, color: "from-purple-500/10 to-fuchsia-500/10" },
    { id: 3, name: "Penanda Buku", path: "/bookmarks", icon: Bookmark, color: "from-rose-500/10 to-pink-500/10" },
  ];

  return (
    <div className="space-y-8">
      <Nav pageName="Al-Quran" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-20">
        {qCategories.map((category) => (
          <NavLink key={category.id} to={category.path}>
            <div className={`group relative overflow-hidden p-8 rounded-[2.5rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98]`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-neutral-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500 shadow-sm">
                  <category.icon size={32} />
                </div>
                <h2 className="text-2xl font-black tracking-tight">{category.name}</h2>
              </div>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default QuranCategories;
