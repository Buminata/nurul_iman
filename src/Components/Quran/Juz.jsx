import { NavLink } from "react-router-dom";
import { Layers, ChevronRight } from "lucide-react";
import Nav from "../Navbar/Nav";

const Juz = () => {
  // Mapping of Juz to its starting Surah
  const juzStarts = [
    { id: 1, name: "Juz 1", startSurah: "Al-Fatihah", startSurahId: 1 },
    { id: 2, name: "Juz 2", startSurah: "Al-Baqarah 142", startSurahId: 2 },
    { id: 3, name: "Juz 3", startSurah: "Al-Baqarah 253", startSurahId: 2 },
    { id: 4, name: "Juz 4", startSurah: "Ali 'Imran 93", startSurahId: 3 },
    { id: 5, name: "Juz 5", startSurah: "An-Nisa' 24", startSurahId: 4 },
    { id: 6, name: "Juz 6", startSurah: "An-Nisa' 148", startSurahId: 4 },
    { id: 7, name: "Juz 7", startSurah: "Al-Ma'idah 82", startSurahId: 5 },
    { id: 8, name: "Juz 8", startSurah: "Al-An'am 111", startSurahId: 6 },
    { id: 9, name: "Juz 9", startSurah: "Al-A'raf 88", startSurahId: 7 },
    { id: 10, name: "Juz 10", startSurah: "Al-Anfal 41", startSurahId: 8 },
    { id: 11, name: "Juz 11", startSurah: "At-Taubah 93", startSurahId: 9 },
    { id: 12, name: "Juz 12", startSurah: "Hud 6", startSurahId: 11 },
    { id: 13, name: "Juz 13", startSurah: "Yusuf 53", startSurahId: 12 },
    { id: 14, name: "Juz 14", startSurah: "Al-Hijr 1", startSurahId: 15 },
    { id: 15, name: "Juz 15", startSurah: "Al-Isra' 1", startSurahId: 17 },
    { id: 16, name: "Juz 16", startSurah: "Al-Kahf 75", startSurahId: 18 },
    { id: 17, name: "Juz 17", startSurah: "Al-Anbiya' 1", startSurahId: 21 },
    { id: 18, name: "Juz 18", startSurah: "Al-Mu'minun 1", startSurahId: 23 },
    { id: 19, name: "Juz 19", startSurah: "Al-Furqan 21", startSurahId: 25 },
    { id: 20, name: "Juz 20", startSurah: "An-Naml 56", startSurahId: 27 },
    { id: 21, name: "Juz 21", startSurah: "Al-'Ankabut 46", startSurahId: 29 },
    { id: 22, name: "Juz 22", startSurah: "Al-Ahzab 31", startSurahId: 33 },
    { id: 23, name: "Juz 23", startSurah: "Ya-Sin 28", startSurahId: 36 },
    { id: 24, name: "Juz 24", startSurah: "Az-Zumar 32", startSurahId: 39 },
    { id: 25, name: "Juz 25", startSurah: "Fussilat 47", startSurahId: 41 },
    { id: 26, name: "Juz 26", startSurah: "Al-Ahqaf 1", startSurahId: 46 },
    { id: 27, name: "Juz 27", startSurah: "Az-Zariyat 31", startSurahId: 51 },
    { id: 28, name: "Juz 28", startSurah: "Al-Mujadilah 1", startSurahId: 58 },
    { id: 29, name: "Juz 29", startSurah: "Al-Mulk 1", startSurahId: 67 },
    { id: 30, name: "Juz 30", startSurah: "An-Naba' 1", startSurahId: 78 },
  ];

  return (
    <div className="min-h-screen theme-bg pb-20">
      <Nav pageName="Daftar Juz" />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {juzStarts.map((juz) => (
            <NavLink key={juz.id} to={`/readQuran?surah=${juz.startSurahId}`}>
              <div className="group p-6 rounded-3xl border theme-card hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black text-lg group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                      {juz.id}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors uppercase tracking-tight">
                        {juz.name}
                      </h3>
                      <p className="text-xs text-neutral-500 font-medium italic">
                        Mulai {juz.startSurah}
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-neutral-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Juz;

