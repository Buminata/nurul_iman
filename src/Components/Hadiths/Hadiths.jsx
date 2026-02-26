import { useState } from "react";
import { X, Copy, BookOpen, Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";
import "./Hadiths.css";
import { toast } from "sonner";

const TheBook = ({ name, number, text, list1, list2, closePage }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    toast.success("Hadits berhasil disalin!");
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        onClick={closePage}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-[3rem] p-10 md:p-14 shadow-2xl overflow-y-auto max-h-[90vh] space-y-10 border border-neutral-100 dark:border-neutral-800"
      >
        <button
          onClick={closePage}
          className="absolute top-8 right-8 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-2xl transition-all z-10"
        >
          <X size={24} />
        </button>

        <div className="space-y-8">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-[2rem] bg-emerald-500 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-emerald-500/20">
              {number}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-1">Kitab Utama</p>
              <h3 className="text-3xl font-black tracking-tighter uppercase">{name}</h3>
            </div>
          </div>

          <div className="p-10 rounded-[2.5rem] bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800 relative">
            <p className="text-4xl font-arabic text-right leading-[1.8] dark:text-neutral-100 font-medium" dir="rtl">
              {text}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Referensi Latin</p>
              <p className="text-neutral-600 dark:text-neutral-400 font-bold">{list1}</p>
            </div>
            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-right">
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Referensi Arab</p>
              <p className="text-neutral-600 dark:text-neutral-400 font-arabic font-bold text-lg" dir="rtl">{list2}</p>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className="w-full flex items-center justify-center gap-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 py-6 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
          >
            <Copy size={18} />
            Salin Teks Hadits
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const HadithCard = ({ name, number, text, list1, list2, image, idName }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="group relative overflow-hidden rounded-[3rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer flex flex-col"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            src={image}
            alt={name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-bottom p-8">
            <div className="mt-auto">
              <span className="px-3 py-1 bg-emerald-500 text-white rounded-lg text-[10px] font-black uppercase tracking-widest mb-3 inline-block">
                Nomor {number}
              </span>
              <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">{idName}</h2>
            </div>
          </div>
        </div>
        <div className="p-8 space-y-4">
          <p className="text-emerald-500 font-arabic text-right text-xl font-bold" dir="rtl">{name}</p>
          <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
            <p className="text-neutral-500 font-medium text-sm italic">Pelajari hadits ini...</p>
            <div className="p-2 rounded-full bg-neutral-50 dark:bg-neutral-800 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <BookOpen size={16} />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <TheBook
            name={name}
            number={number}
            text={text}
            list1={list1}
            list2={list2}
            closePage={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function Hadiths() {
  const [searchQuery, setSearchQuery] = useState("");

  const hadithData = [
    {
      id: 0,
      name: "صحيح البخاري",
      number: 1,
      text: "حَدَّثَنَا عَبْدُ اللَّهِ بْنُ مُسْلِمٍ، حَدَّثَنَا مَالِكٌ، عَنْ هِشَامِ بْنِ عُرْوَةَ، عَنْ أَبِيهِ، عَنْ عَائِشَةَ، قَالَتْ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: 'إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ، إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ'",
      list1: "Sahih al-bukhari 1386",
      list2: "صحيح البخاري ۱۳٨٦",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000",
      idName: "Shahih Bukhari"
    },
    {
      id: 1,
      name: "صحيح مسلم",
      number: 1,
      text: "حَدَّثَنَا أَبُو بَكْرِ بْنُ أَبِي شَيْبَةَ، حَدَّثَنَا عَبْدُ اللَّهِ بْنُ نُمَيْرٍ، حَدَّثَنَا مُحَمَّدُ بْنُ عَمْرٍو، عَنْ أَبِي سَلَمَةَ، عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم ‏ '‏الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ‏'‏",
      list1: "Sahih Muslim 2664",
      list2: "صحيح مسلم ۲٦٦٤",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000",
      idName: "Shahih Muslim"
    },
    {
      id: 2,
      name: "سنن الترمذي",
      number: 1,
      text: "حَدَّثَنَا قُتَيْبَةُ، حَدَّثَنَا أَبُو عَوَانَةَ، عَنْ سِمَاكِ بْنِ حَرْبٍ، عَنْ مُصْعَبِ بْنِ سَعْدٍ، عَنِ ابْنِ عُمَرَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم قَالَ ‏ '‏لاَ تُقْبَلُ صَلاَةٌ بِغَيْرِ طُهُورٍ وَلاَ صَدَقَةٌ مِنْ غُلُولٍ‏'‏",
      list1: "Sunan at-Tirmidhi 1",
      list2: "سنن الترمذي ۱",
      image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000",
      idName: "Sunan at-Tirmidhi"
    },
    {
      id: 3,
      name: "سنن أبي داود",
      number: 1,
      text: "حَدَّثَنَا مُسَدَّدٌ، حَدَّثَنَا عِيسَى بْنُ يُونُسَ، عَنْ هِشَامِ بْنِ عُرْوَةَ، عَنْ أَبِيهِ، عَنْ عَائِشَةَ، قَالَتْ كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا اغْتَسَلَ مِنَ الْجَنَابَةِ يَبْدَأُ فَيَغْسِلُ يَدَيْهِ ثُمَّ يُفْرِغُ بِيَمِينِهِ عَلَى شِمَالِهِ فَيَغْسِلُ فَرْجَهُ",
      list1: "Sunan Abi Dawud 242",
      list2: "سنن أبي داود ٢٤٢",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000",
      idName: "Sunan Abi Dawud"
    },
    {
      id: 4,
      name: "سنن ابن ماجه",
      number: 1,
      text: "حَدَّثَنَا أَبُو بَكْرِ بْنُ أَبِي شَيْبَةَ، حَدَّثَنَا سُفْيَانُ بْنُ عُيَيْنَةَ، عَنِ الزُّهْرِيِّ، عَنْ سَعِيدِ بْنِ الْمُسَيَّبِ، عَنْ أَبِي هُرَيْرَةَ، قَالَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم ‏ '‏إِذَا اسْتَيْقَظَ أَحَدُكُمْ مِنْ نَوْمِهِ فَلاَ يَغْمِسْ يَدَهُ فِي الإِنَاءِ حَتَّى يَغْسِلَهَا ثَلاَثًا فَإِنَّهُ لاَ يَدْرِي أَيْنَ بَاتَتْ يَدُهُ‏'‏",
      list1: "Sunan Ibn Majah 395",
      list2: "سنن ابن ماجه ٣٩٥",
      image: "https://images.unsplash.com/photo-1595261821422-79354eef588b?q=80&w=1000",
      idName: "Sunan Ibn Majah"
    },
    {
      id: 5,
      name: "سنن النسائي",
      number: 1,
      text: "أَخْبَرَنَا قُتَيْبَةُ، قَالَ حَدَّثَنَا سُفْيَانُ، عَنِ الزُّهْرِيِّ، عَنْ أَبِي سَلَمَةَ، عَنْ أَبِي هُرَيْرَةَ، أَنَّ النَّبِيَّ صلى الله عليه وسلم قَالَ ‏ '‏إِذَا اسْتَيْقَظَ أَحَدُكُمْ مِنْ نَوْمِهِ فَلاَ يَغْمِسْ يَدَهُ فِي وُضُوئِهِ حَتَّى يَغْسِلَهَا ثَلاَثًا فَإِنَّ أَحَدُكُمْ لاَ يَدْرِي أَيْنَ بَاتَتْ يَدُهُ‏'‏",
      list1: "Sunan an-Nasa'i 1",
      list2: "سنن النسائي ۱",
      image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=1000",
      idName: "Sunan an-Nasa'i"
    }
  ];

  const filteredData = hadithData.filter(h =>
    h.idName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Perbendaharaan Hadits" />

      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-neutral-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/40 to-emerald-600/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-widest">
            <Sparkles size={14} className="text-emerald-400" />
            Sunnah Nabawiyah
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">
            Khazanah <span className="text-emerald-400">Hadits.</span>
          </h1>
          <p className="text-white/60 max-w-xl font-medium text-lg leading-relaxed">
            Menyelami perkataan dan perbuatan Rasulullah SAW melalui kitab-kitab hadits otoritatif.
          </p>
        </div>
      </div>

      <div className="relative max-w-2xl mx-auto mb-12">
        <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-neutral-400" size={24} />
        <input
          type="text"
          placeholder="Cari kitab atau teks arab..."
          className="w-full pl-16 pr-8 py-6 rounded-full border theme-card focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all shadow-2xl text-lg font-medium"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredData.map((item) => (
          <HadithCard key={item.id} {...item} />
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-800 rounded-[2rem] flex items-center justify-center mx-auto text-neutral-300">
            <Search size={32} />
          </div>
          <p className="text-neutral-500 font-black uppercase tracking-widest">Hadits tidak ditemukan</p>
        </div>
      )}
    </div>
  );
}

export default Hadiths;
