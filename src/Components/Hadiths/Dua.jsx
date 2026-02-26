import { useState } from "react";
import { Heart, Sparkles, Quote, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

const DuaCard = ({ tittle, text }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col p-8 rounded-[2.5rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-1"
    >
      <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-rose-500">
          <Heart size={18} />
        </button>
        <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-emerald-500">
          <Share2 size={18} />
        </button>
      </div>

      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h4 className="text-3xl font-arabic text-emerald-500 leading-relaxed">{tittle}</h4>
          <div className="w-12 h-1 bg-emerald-500/20 rounded-full mx-auto" />
        </div>

        <div className="relative p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 italic text-center">
          <Quote className="absolute -top-2 -left-2 text-emerald-500/20" size={32} />
          <p className="text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            "{text}"
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Dua = () => {
  const [cards] = useState([
    { id: 1, tittle: "دُعَاءُ الحِفَاظِ مِنَ الشَّرِّ", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا خَلَقَ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ" },
    { id: 2, tittle: "دُعَاءُ المَغْفِرَةِ", text: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنتَ التَّوَابُ الرَّحِيمُ" },
    { id: 3, tittle: "دُعَاءُ الاسْتِعَانَةِ بِاللهِ", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ رَحْمَتَكَ وَمَغْفِرَتَكَ وَفَرَجَكَ وَتَوْفِيقَكَ" },
    { id: 4, tittle: "دُعَاءُ الصَّبْرِ", text: "رَبِّ لَا تُؤَاخِذْنِي بِمَا نَسِيْتُ أَوْ أَخْطَأْتُ وَمَا يَحْمِلُهُ قَلْبِي" },
    { id: 5, tittle: "دُعَاءُ الشِّفَاءِ", text: "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبْ البَاسَ شِفَاءً لَا يُغَادِرُ سَقَمًا" },
    { id: 6, tittle: "دُعَاءُ الذُّرِّيَّةِ الطَّيِّبَةِ", text: "رَبِّ هَبْ لِي مِنْ لَدُنكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاء" },
    { id: 7, tittle: "دُعَاءُ الرِّزْقِ", text: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ" },
    { id: 8, tittle: "دُعَاءُ الحِفَاظِ مِنَ الْحَسَدِ", text: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ" },
    { id: 9, tittle: "دُعَاءُ التَّوْكِيلِ عَلَى اللهِ", text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ" },
    { id: 10, tittle: "دُعَاءُ التَّيْسِيرِ", text: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا" },
    { id: 11, tittle: "دُعَاءُ النُّصْرَةِ", text: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ" },
    { id: 12, tittle: "دُعَاءُ الحِفَاظِ عَلَى الدِّينِ", text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ" },
    { id: 13, tittle: "دُعَاءُ التَّقْوَى", text: "اللَّهُمَّ زَيِّنَّا بِزِينَةِ الْإِيمَانِ وَاجْعَلْنَا هُدَاةً مُهْتَدِينَ" },
    { id: 14, tittle: "دُعَاءُ الرِّضَا بِقَضَاءِ اللهِ", text: "اللَّهُمَّ اجْعَلْنِي رَاضِيًا بِقَضَائِكَ وَقَنِّعْنِي بِمَا قَسَمْتَهُ لِي" },
    { id: 15, tittle: "دُعَاءُ الإِخْلاَصِ", text: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ" },
    { id: 16, tittle: "دُعَاءُ السَّلاَمَةِ", text: "اللَّهُمَّ احْفَظْنَا مِنْ بَيْنِ أَيْدِينَا وَمِنْ خَلْفِنَا وَعَنْ أَيْمَانِنَا وَعَنْ شَمَائِلِنَا وَمِنْ فَوْقِنَا وَنَعُوذُ بِعَظَمَتِكَ أَنْ نُغْتَالَ مِنْ تَحْتِنَا" },
    { id: 17, tittle: "دُعَاءُ الحِفْظِ", text: "رَبِّ اجْعَلْنِي وَأَهْلِي فِي مَعِيَّتِكَ وَاحْفَظْنَا بِعَيْنِكَ الَّتِي لَا تَنَامُ" },
    { id: 18, tittle: "دُعَاءُ التَّوْبَةِ", text: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ" },
  ]);

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      <Nav pageName="Kumpulan Doa" />

      {/* Hero Section */}
      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group shadow-2xl shadow-rose-500/10">
        <div className="absolute inset-0 bg-neutral-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-rose-600/40 via-black/20 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <div className="flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-widest">
            <Heart size={14} className="text-rose-400" fill="currentColor" />
            Senjata Orang Beriman
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">
            Kumpulan <span className="text-emerald-400">Doa</span> Harian
          </h1>
          <p className="text-white/70 max-w-lg font-medium">
            Koleksi doa-doa pilihan dari Al-Qur'an dan As-Sunnah untuk berbagai kebutuhan hidup.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card) => (
          <DuaCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};

export default Dua;
