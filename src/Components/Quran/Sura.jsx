import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { List, Search, BookOpen } from "lucide-react";
import Nav from "../Navbar/Nav";
import axios from "axios";

const Sura = () => {
  const [suras, setSuras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchSuras = async () => {
      try {
        const response = await axios.get("https://equran.id/api/v2/surat");
        setSuras(response.data.data);
      } catch (error) {
        console.error("Error fetching suras:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSuras();
  }, []);

  const filteredSuras = suras.filter((sura) =>
    sura.namaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sura.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen theme-bg pb-20">
      <Nav pageName="Daftar Surah" />

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
          <input
            type="text"
            placeholder="Cari surah (contoh: Al-Fatihah)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border theme-card focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-neutral-500 font-medium">Memuat daftar surah...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSuras.map((sura) => (
              <NavLink key={sura.nomor} to={`/readQuran?surah=${sura.nomor}`}>
                <div className="group p-5 rounded-2xl border theme-card hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-lg group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                        {sura.nomor}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {sura.namaLatin}
                        </h3>
                        <p className="text-sm text-neutral-500">
                          {sura.arti} • {sura.jumlahAyat} Ayat
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-arabic text-2xl mb-1">{sura.nama}</p>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                        {sura.tempatTurun}
                      </p>
                    </div>
                  </div>
                </div>
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sura;

