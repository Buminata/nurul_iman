import { useState } from "react";
import { X, Info, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./AllahNames.css";
import Nav from "../Navbar/Nav";

const ExplainName = ({
  name,
  pronunciation,
  engName,
  meaning,
  definition,
  closePage,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={closePage}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh] space-y-8"
      >
        <button
          onClick={closePage}
          className="absolute top-8 right-8 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-6xl font-arabic text-emerald-500 mb-4">{name}</h3>
            <p className="text-2xl font-black tracking-widest uppercase">{engName}</p>
            <div className="flex justify-center gap-4 text-sm font-bold uppercase tracking-widest text-neutral-400">
              <span>{pronunciation}</span>
              <span>•</span>
              <span className="text-emerald-500">{meaning}</span>
            </div>
          </div>

          <div className="p-6 rounded-[2rem] bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
            <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-2">Makna & Penjelasan</h4>
            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
              {definition || `${engName} bermakna ${meaning}. Nama ini menunjukkan sifat keagungan Allah SWT yang sempurna bagi seluruh makhluk-Nya.`}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const AllahName = ({
  name,
  pronunciation,
  meaning,
  engName,
  definition,
}) => {
  const [explainNameOpen, setExplainNameOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setExplainNameOpen(true)}
        className="group relative flex flex-col items-center justify-center p-8 rounded-[2rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer aspect-square"
      >
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <Info size={18} className="text-emerald-500" />
        </div>
        <p className="text-4xl font-arabic text-emerald-500 group-hover:scale-110 transition-transform mb-4">
          {name}
        </p>
        <p className="text-[10px] font-black tracking-[0.2em] text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors text-center uppercase">
          {engName}
        </p>
      </div>

      <AnimatePresence>
        {explainNameOpen && (
          <ExplainName
            name={name}
            pronunciation={pronunciation}
            engName={engName}
            meaning={meaning}
            definition={definition}
            closePage={() => setExplainNameOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function AllahNames() {
  const [searchQuery, setSearchQuery] = useState("");

  const allNames = [
    { id: 1, name: "الرَّحْمَنُ", engName: "Ar-Rahman", pronunciation: "Ar-Rahman", meaning: "Maha Pengasih" },
    { id: 2, name: "الرَّحِيمُ", engName: "Ar-Raheem", pronunciation: "Ar-Raheem", meaning: "Maha Penyayang" },
    { id: 3, name: "الْمَلِكُ", engName: "Al-Malik", pronunciation: "Al-Malik", meaning: "Maha Merajai" },
    { id: 4, name: "الْقُدُّوسُ", engName: "Al-Quddus", pronunciation: "Al-Quddus", meaning: "Maha Suci" },
    { id: 5, name: "السَّلاَمُ", engName: "As-Salam", pronunciation: "As-Salam", meaning: "Maha Memberi Kesejahteraan" },
    { id: 6, name: "الْمُؤْمِنُ", engName: "Al-Mu'min", pronunciation: "Al-Mu'min", meaning: "Maha Pemberi Keamanan" },
    { id: 7, name: "الْمُهَيْمِنُ", engName: "Al-Muhaimin", pronunciation: "Al-Muhaimin", meaning: "Maha Memelihara" },
    { id: 8, name: "الْعَزِيزُ", engName: "Al-Aziz", pronunciation: "Al-Aziz", meaning: "Maha Perkasa" },
    { id: 9, name: "الْجَبَّارُ", engName: "Al-Jabbar", pronunciation: "Al-Jabbar", meaning: "Maha Gagah" },
    { id: 10, name: "الْمُتَكَبِّرُ", engName: "Al-Mutakabbir", pronunciation: "Al-Mutakabbir", meaning: "Maha Megah" },
    { id: 11, name: "الْخَالِقُ", engName: "Al-Khaliq", pronunciation: "Al-Khaliq", meaning: "Maha Pencipta" },
    { id: 12, name: "الْبَارِئُ", engName: "Al-Baari'", pronunciation: "Al-Baari'", meaning: "Maha Melepaskan" },
    { id: 13, name: "الْمُصَوِّرُ", engName: "Al-Mushawwir", pronunciation: "Al-Mushawwir", meaning: "Maha Membentuk Rupa" },
    { id: 14, name: "الْغَفَّارُ", engName: "Al-Ghaffar", pronunciation: "Al-Ghaffar", meaning: "Maha Pengampun" },
    { id: 15, name: "الْقَهَّارُ", engName: "Al-Qahhar", pronunciation: "Al-Qahhar", meaning: "Maha Memaksa" },
    { id: 16, name: "الْوَهَّابُ", engName: "Al-Wahhab", pronunciation: "Al-Wahhab", meaning: "Maha Pemberi Karunia" },
    { id: 17, name: "الرَّزَّاقُ", engName: "Ar-Razzaq", pronunciation: "Ar-Razzaq", meaning: "Maha Pemberi Rezeki" },
    { id: 18, name: "الْفَتَّاحُ", engName: "Al-Fattah", pronunciation: "Al-Fattah", meaning: "Maha Pembuka Rahmat" },
    { id: 19, name: "الْعَلِيمُ", engName: "Al-Alim", pronunciation: "Al-Alim", meaning: "Maha Mengetahui" },
    { id: 20, name: "الْقَابِضُ", engName: "Al-Qabidh", pronunciation: "Al-Qabidh", meaning: "Maha Menyempitkan" },
    { id: 21, name: "الْبَاسِطُ", engName: "Al-Basith", pronunciation: "Al-Basith", meaning: "Maha Melapangkan" },
    { id: 22, name: "الْخَافِضُ", engName: "Al-Khafidh", pronunciation: "Al-Khafidh", meaning: "Maha Merendahkan" },
    { id: 23, name: "الرَّافِعُ", engName: "Ar-Rafi'", pronunciation: "Ar-Rafi'", meaning: "Maha Meninggikan" },
    { id: 24, name: "الْمُعِزُّ", engName: "Al-Mu'izz", pronunciation: "Al-Mu'izz", meaning: "Maha Memuliakan" },
    { id: 25, name: "الْمُذِلُّ", engName: "Al-Mudzill", pronunciation: "Al-Mudzill", meaning: "Maha Menghinakan" },
    { id: 26, name: "السَّمِيعُ", engName: "As-Sami'", pronunciation: "As-Sami'", meaning: "Maha Mendengar" },
    { id: 27, name: "الْبَصِيرُ", engName: "Al-Bashir", pronunciation: "Al-Bashir", meaning: "Maha Melihat" },
    { id: 28, name: "الْحَكَمُ", engName: "Al-Hakam", pronunciation: "Al-Hakam", meaning: "Maha Menetapkan" },
    { id: 29, name: "الْعَدْلُ", engName: "Al-Adl", pronunciation: "Al-Adl", meaning: "Maha Adil" },
    { id: 30, name: "اللَّطِيفُ", engName: "Al-Lathif", pronunciation: "Al-Lathif", meaning: "Maha Lembut" },
    { id: 31, name: "الْخَبِيرُ", engName: "Al-Khabir", pronunciation: "Al-Khabir", meaning: "Maha Mengenal" },
    { id: 32, name: "الْحَلِيمُ", engName: "Al-Halim", pronunciation: "Al-Halim", meaning: "Maha Penyantun" },
    { id: 33, name: "الْعَظِيمُ", engName: "Al-Azhim", pronunciation: "Al-Azhim", meaning: "Maha Agung" },
    { id: 34, name: "الْغَفُورُ", engName: "Al-Ghafur", pronunciation: "Al-Ghafur", meaning: "Maha Memberi Pengampunan" },
    { id: 35, name: "الشَّكُورُ", engName: "Asy-Syakur", pronunciation: "Asy-Syakur", meaning: "Maha Pembalas Budi" },
    { id: 36, name: "الْعَلِيُّ", engName: "Al-Aliyy", pronunciation: "Al-Aliyy", meaning: "Maha Tinggi" },
    { id: 37, name: "الْكَبِيرُ", engName: "Al-Kabir", pronunciation: "Al-Kabir", meaning: "Maha Besar" },
    { id: 38, name: "الْحَفِيظُ", engName: "Al-Hafizh", pronunciation: "Al-Hafizh", meaning: "Maha Memelihara" },
    { id: 39, name: "الْمُقِيتُ", engName: "Al-Muqit", pronunciation: "Al-Muqit", meaning: "Maha Pemberi Kecukupan" },
    { id: 40, name: "الْحَسِيبُ", engName: "Al-Hasib", pronunciation: "Al-Hasib", meaning: "Maha Membuat Perhitungan" },
    { id: 41, name: "الْجَلِيلُ", engName: "Al-Jalil", pronunciation: "Al-Jalil", meaning: "Maha Luhur" },
    { id: 42, name: "الْكَرِيمُ", engName: "Al-Karim", pronunciation: "Al-Karim", meaning: "Maha Pemurah" },
    { id: 43, name: "الرَّقِيبُ", engName: "Ar-Raqib", pronunciation: "Ar-Raqib", meaning: "Maha Mengawasi" },
    { id: 44, name: "الْمُجِيبُ", engName: "Al-Mujib", pronunciation: "Al-Mujib", meaning: "Maha Mengabulkan" },
    { id: 45, name: "الْوَاسِعُ", engName: "Al-Wasi'", pronunciation: "Al-Wasi'", meaning: "Maha Luas" },
    { id: 46, name: "الْحَكِيمُ", engName: "Al-Hakim", pronunciation: "Al-Hakim", meaning: "Maha Bijaksana" },
    { id: 47, name: "الْوَدُودُ", engName: "Al-Wadud", pronunciation: "Al-Wadud", meaning: "Maha Mengasihi" },
    { id: 48, name: "الْمَجِيدُ", engName: "Al-Majid", pronunciation: "Al-Majid", meaning: "Maha Mulia" },
    { id: 49, name: "الْبَاعِثُ", engName: "Al-Ba'its", pronunciation: "Al-Ba'its", meaning: "Maha Membangkitkan" },
    { id: 50, name: "الشَّهِيدُ", engName: "Asy-Syahid", pronunciation: "Asy-Syahid", meaning: "Maha Menyaksikan" },
    { id: 51, name: "الْحَقُّ", engName: "Al-Haqq", pronunciation: "Al-Haqq", meaning: "Maha Benar" },
    { id: 52, name: "الْوَكِيلُ", engName: "Al-Wakil", pronunciation: "Al-Wakil", meaning: "Maha Memelihara" },
    { id: 53, name: "الْقَوِيُّ", engName: "Al-Qawiyyu", pronunciation: "Al-Qawiyyu", meaning: "Maha Kuat" },
    { id: 54, name: "الْمَتِينُ", engName: "Al-Matin", pronunciation: "Al-Matin", meaning: "Maha Kokoh" },
    { id: 55, name: "الْوَلِيُّ", engName: "Al-Waliyy", pronunciation: "Al-Waliyy", meaning: "Maha Melindungi" },
    { id: 56, name: "الْحَمِيدُ", engName: "Al-Hamid", pronunciation: "Al-Hamid", meaning: "Maha Terpuji" },
    { id: 57, name: "الْمُحْصِي", engName: "Al-Muhshi", pronunciation: "Al-Muhshi", meaning: "Maha Menghitung" },
    { id: 58, name: "الْمُبْدِئُ", engName: "Al-Mubdi'", pronunciation: "Al-Mubdi'", meaning: "Maha Memulai" },
    { id: 59, name: "الْمُعِيدُ", engName: "Al-Mu'id", pronunciation: "Al-Mu'id", meaning: "Maha Mengembalikan" },
    { id: 60, name: "الْمُحْيِي", engName: "Al-Muhyi", pronunciation: "Al-Muhyi", meaning: "Maha Menghidupkan" },
    { id: 61, name: "الْمُمِيتُ", engName: "Al-Mumit", pronunciation: "Al-Mumit", meaning: "Maha Mematikan" },
    { id: 62, name: "الْحَيُّ", engName: "Al-Hayyu", pronunciation: "Al-Hayyu", meaning: "Maha Hidup" },
    { id: 63, name: "الْقَيُّومُ", engName: "Al-Qayyum", pronunciation: "Al-Qayyum", meaning: "Maha Mandiri" },
    { id: 64, name: "الْوَاجِدُ", engName: "Al-Wajid", pronunciation: "Al-Wajid", meaning: "Maha Penemu" },
    { id: 65, name: "الْمَاجِدُ", engName: "Al-Majid", pronunciation: "Al-Majid", meaning: "Maha Mulia" },
    { id: 66, name: "الْوَاحِدُ", engName: "Al-Wahid", pronunciation: "Al-Wahid", meaning: "Maha Tunggal" },
    { id: 67, name: "الْأَحَدُ", engName: "Al-Ahad", pronunciation: "Al-Ahad", meaning: "Maha Esa" },
    { id: 68, name: "الصَّمَدُ", engName: "Ash-Shamad", pronunciation: "Ash-Shamad", meaning: "Maha Dibutuhkan" },
    { id: 69, name: "الْقَادِرُ", engName: "Al-Qadir", pronunciation: "Al-Qadir", meaning: "Maha Menentukan" },
    { id: 70, name: "الْمُقْتَدِرُ", engName: "Al-Muqtadir", pronunciation: "Al-Muqtadir", meaning: "Maha Berkuasa" },
    { id: 71, name: "الْمُقَدِّمُ", engName: "Al-Muqaddim", pronunciation: "Al-Muqaddim", meaning: "Maha Mendahulukan" },
    { id: 72, name: "الْمُؤَخِّرُ", engName: "Al-Mu'akkhir", pronunciation: "Al-Mu'akkhir", meaning: "Maha Mengakhirkan" },
    { id: 73, name: "الْأَوَّلُ", engName: "Al-Awwal", pronunciation: "Al-Awwal", meaning: "Maha Awal" },
    { id: 74, name: "الْآخِرُ", engName: "Al-Akhir", pronunciation: "Al-Akhir", meaning: "Maha Akhir" },
    { id: 75, name: "الظَّاهِرُ", engName: "Az-Zhahir", pronunciation: "Az-Zhahir", meaning: "Maha Nyata" },
    { id: 76, name: "الْبَاطِنُ", engName: "Al-Bathin", pronunciation: "Al-Bathin", meaning: "Maha Ghaib" },
    { id: 77, name: "الْوَالِي", engName: "Al-Wali", pronunciation: "Al-Wali", meaning: "Maha Memerintah" },
    { id: 78, name: "الْمُتَعَالِي", engName: "Al-Muta'ali", pronunciation: "Al-Muta'ali", meaning: "Maha Tinggi" },
    { id: 79, name: "الْبَرُّ", engName: "Al-Barru", pronunciation: "Al-Barru", meaning: "Maha Penderma" },
    { id: 80, name: "التَّوَّابُ", engName: "At-Tawwab", pronunciation: "At-Tawwab", meaning: "Maha Penerima Tobat" },
    { id: 81, name: "الْمُنْتَقِمُ", engName: "Al-Muntaqim", pronunciation: "Al-Muntaqim", meaning: "Maha Pemberi Balasan" },
    { id: 82, name: "الْعَفُوُّ", engName: "Al-Afuww", pronunciation: "Al-Afuww", meaning: "Maha Pemaaf" },
    { id: 83, name: "الرَّؤُوفُ", engName: "Ar-Ra'uf", pronunciation: "Ar-Ra'uf", meaning: "Maha Pengasuh" },
    { id: 84, name: "مَالِكُ الْمُلْكِ", engName: "Malikul Mulk", pronunciation: "Malikul Mulk", meaning: "Penguasa Kerajaan" },
    { id: 85, name: "ذُو الْجَلاَلِ وَالْإِكْرَامِ", engName: "Dzul Jalaali wal Ikraam", pronunciation: "Dzul Jalaali wal Ikraam", meaning: "Pemilik Kebesaran dan Kemuliaan" },
    { id: 86, name: "الْمُقْسِطُ", engName: "Al-Muqsith", pronunciation: "Al-Muqsith", meaning: "Maha Pemberi Keadilan" },
    { id: 87, name: "الْجَامِعُ", engName: "Al-Jami'", pronunciation: "Al-Jami'", meaning: "Maha Mengumpulkan" },
    { id: 88, name: "الْغَنِيُّ", engName: "Al-Ghaniyy", pronunciation: "Al-Ghaniyy", meaning: "Maha Kaya" },
    { id: 89, name: "الْمُغْنِي", engName: "Al-Mughni", pronunciation: "Al-Mughni", meaning: "Maha Pemberi Kekayaan" },
    { id: 90, name: "الْمَانِعُ", engName: "Al-Mani'", pronunciation: "Al-Mani'", meaning: "Maha Mencegah" },
    { id: 91, name: "الضَّارُّ", engName: "Adh-Dharr", pronunciation: "Adh-Dharr", meaning: "Maha Penimpa Kemudharatan" },
    { id: 92, name: "النَّافِعُ", engName: "An-Nafi'", pronunciation: "An-Nafi'", meaning: "Maha Pemberi Manfaat" },
    { id: 93, name: "النُّورُ", engName: "An-Nur", pronunciation: "An-Nur", meaning: "Maha Bercahaya" },
    { id: 94, name: "الْهَادِي", engName: "Al-Hadi", pronunciation: "Al-Hadi", meaning: "Maha Pemberi Petunjuk" },
    { id: 95, name: "الْبَدِيعُ", engName: "Al-Badi'", pronunciation: "Al-Badi'", meaning: "Maha Pencipta (baru)" },
    { id: 96, name: "الْبَاقِي", engName: "Al-Baqi", pronunciation: "Al-Baqi", meaning: "Maha Kekal" },
    { id: 97, name: "الْوَارِثُ", engName: "Al-Warits", pronunciation: "Al-Warits", meaning: "Maha Pewaris" },
    { id: 98, name: "الرَّشِيدُ", engName: "Ar-Rasyid", pronunciation: "Ar-Rasyid", meaning: "Maha Pandai" },
    { id: 99, name: "الصَّبُورُ", engName: "As-Shabur", pronunciation: "As-Shabur", meaning: "Maha Sabar" }
  ];

  const filteredNames = allNames.filter(n =>
    n.engName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.pronunciation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Asmaul Husna" />

      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-emerald-600 dark:bg-emerald-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-6 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter"
          >
            99 Nama Allah
          </motion.h1>
          <div className="relative w-full max-w-md group/input">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 group-focus-within/input:text-emerald-400 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Cari nama Allah..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white pl-12 pr-6 py-4 rounded-2xl outline-none focus:bg-white/20 focus:border-emerald-400/50 transition-all placeholder:text-white/40"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {filteredNames.map((n) => (
          <AllahName
            key={n.id}
            name={n.name}
            engName={n.engName}
            pronunciation={n.pronunciation}
            meaning={n.meaning}
          />
        ))}
      </div>

      {filteredNames.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-neutral-500 font-medium italic">Nama tidak ditemukan...</p>
        </div>
      )}
    </div>
  );
}

export default AllahNames;
