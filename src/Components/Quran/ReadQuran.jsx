import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCopy,
  faBookOpen,
  faHighlighter,
  faBookmark,
  faArrowLeft,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import { Book, Headset, Share2 } from "lucide-react";
import "./ReadQuran.css";
import Nav from "../Navbar/Nav";
import axios from "axios";
import { toast } from "sonner";

const Ayah = ({ nomorAyat, teksArab, teksLatin, teksIndonesia, handleBookmark }) => {
  const [isHighLighted, setIsHighLighted] = useState(false);

  const handleCopy = () => {
    const text = `${teksArab}\n\n${teksLatin}\n\n${teksIndonesia}`;
    navigator.clipboard.writeText(text);
    toast.success(`Ayat ${nomorAyat} disalin`);
  };

  return (
    <div className={`p-6 rounded-3xl mb-6 transition-all border theme-card ${isHighLighted ? 'border-emerald-500 shadow-lg shadow-emerald-500/10' : ''} group hover:shadow-lg relative overflow-hidden`}>
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-emerald-500/20">
            {nomorAyat}
          </div>
          <div className="flex gap-1">
            <button onClick={handleCopy} className="p-2 hover:bg-emerald-500/10 rounded-lg text-neutral-400 hover:text-emerald-500 transition-colors">
              <FontAwesomeIcon icon={faCopy} />
            </button>
            <button onClick={() => setIsHighLighted(!isHighLighted)} className={`p-2 rounded-lg transition-colors ${isHighLighted ? 'text-emerald-500 bg-emerald-500/10' : 'text-neutral-400 hover:bg-emerald-500/10'}`}>
              <FontAwesomeIcon icon={faHighlighter} />
            </button>
            <button onClick={handleBookmark} className="p-2 hover:bg-emerald-500/10 rounded-lg text-neutral-400 hover:text-emerald-500 transition-colors">
              <FontAwesomeIcon icon={faBookmark} />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-8 text-right">
        <p className="font-arabic text-4xl leading-[1.8] select-all tracking-wide opacity-90 hover:opacity-100 transition-opacity">
          {teksArab}
        </p>
      </div>

      <div className="mt-8 space-y-4 text-left">
        <p className="text-emerald-600 dark:text-emerald-400 font-medium italic text-lg leading-relaxed">
          {teksLatin}
        </p>
        <p className="opacity-70 text-lg leading-relaxed">
          {teksIndonesia}
        </p>
      </div>
    </div>
  );
};


const ReadQuran = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [surahData, setSurahData] = useState(null);
  const [loading, setLoading] = useState(true);
  const queryParams = new URLSearchParams(location.search);
  const surahId = queryParams.get("surah") || "1";

  useEffect(() => {
    const fetchSurah = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`https://equran.id/api/v2/surat/${surahId}`);
        setSurahData(response.data.data);
        window.scrollTo(0, 0);
      } catch (error) {
        console.error("Error fetching surah:", error);
        toast.error("Gagal memuat surah");
      } finally {
        setLoading(false);
      }
    };
    fetchSurah();
  }, [surahId]);

  const handleBookmark = (ayat) => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    const newBookmark = {
      ...ayat,
      surahName: surahData.namaLatin,
      surahNomor: surahData.nomor
    };

    if (!bookmarks.some(b => b.surahNomor === newBookmark.surahNomor && b.nomorAyat === newBookmark.nomorAyat)) {
      bookmarks.push(newBookmark);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      toast.success("Ditambahkan ke penanda buku");
    } else {
      toast.info("Sudah ada di penanda buku");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-neutral-500 font-bold animate-pulse">Membuka Kalamullah...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen theme-bg pb-20">
      <Nav pageName={surahData?.namaLatin || "Al-Quran"} />

      {/* Surah Header Card */}
      <div className="container mx-auto px-4 pt-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-600 to-teal-700 p-8 text-white shadow-2xl shadow-emerald-900/20 mb-10">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Book size={180} />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div>
              <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">
                  Surah {surahData.nomor}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">
                  {surahData.tempatTurun}
                </span>
              </div>
              <h1 className="text-5xl font-black mb-1">{surahData.namaLatin}</h1>
              <p className="text-xl text-emerald-100 font-medium">
                {surahData.arti} • {surahData.jumlahAyat} Ayat
              </p>
            </div>

            <div className="text-center md:text-right">
              <p className="font-arabic text-6xl mb-2">{surahData.nama}</p>
              <div className="flex gap-2 justify-center md:justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10 backdrop-blur-sm">
                  <Headset size={20} />
                  <span>Dengar Audio</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bismillah Header (Except for At-Tawbah) */}
        {surahData.nomor !== 9 && surahData.nomor !== 1 && (
          <div className="text-center py-12">
            <p className="font-arabic text-4xl opacity-90">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
          </div>
        )}

        {/* Verses List */}
        <div className="max-w-4xl mx-auto">
          {surahData.ayat.map((ayat) => (
            <Ayah
              key={ayat.nomorAyat}
              nomorAyat={ayat.nomorAyat}
              teksArab={ayat.teksArab}
              teksLatin={ayat.teksLatin}
              teksIndonesia={ayat.teksIndonesia}
              handleBookmark={() => handleBookmark(ayat)}
            />
          ))}
        </div>

        {/* Pagination/Navigator */}
        <div className="flex justify-between items-center mt-12 mb-8 gap-4 overflow-x-auto py-4">
          {surahData.nomor > 1 && (
            <button
              onClick={() => navigate(`/readQuran?surah=${surahData.nomor - 1}`)}
              className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white dark:bg-neutral-800 border theme-card hover:border-emerald-500 transition-all whitespace-nowrap"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              <span>Surah Sebelumnya</span>
            </button>
          )}
          <div className="hidden sm:block flex-1 border-b border-dashed opacity-10 mx-4" />
          {surahData.nomor < 114 && (
            <button
              onClick={() => navigate(`/readQuran?surah=${surahData.nomor + 1}`)}
              className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 transition-all whitespace-nowrap shadow-lg shadow-emerald-600/20"
            >
              <span>Surah Berikutnya</span>
              <FontAwesomeIcon icon={faArrowLeft} className="rotate-180" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReadQuran;

