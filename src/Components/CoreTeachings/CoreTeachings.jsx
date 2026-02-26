import { useState } from "react";
import { X, ArrowLeft, BookOpen, Quote, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

const CardDetails = ({
  tittle,
  subTittle,
  text,
  text2,
  list1,
  list2,
  list3,
  list4,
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

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-5xl font-arabic text-emerald-500 mb-2">{tittle}</h3>
            <h4 className="text-2xl font-black tracking-tight">{subTittle}</h4>
          </div>

          <div className="relative p-8 rounded-[2.5rem] bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 italic">
            <Quote className="absolute top-6 left-6 text-emerald-500/20" size={40} />
            <div className="space-y-6 relative z-10">
              <p className="text-2xl font-arabic text-right leading-loose" dir="rtl">{text}</p>
              <p className="text-neutral-600 dark:text-neutral-300 font-medium text-center leading-relaxed">
                "{text2}"
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-500 font-black uppercase tracking-widest text-xs px-2">
              <Sparkles size={14} />
              Manfaat & Hikmah
            </div>
            <div className="grid gap-3">
              {[list1, list2, list3, list4].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-neutral-800 shadow-sm border border-neutral-100 dark:border-neutral-700/50 group hover:border-emerald-500/30 transition-colors">
                  <CheckCircle2 className="shrink-0 text-emerald-500" size={20} />
                  <p className="text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Card = ({ tittle, subTittle, text, text2, list1, list2, list3, list4 }) => {
  const [cardDetailsOpen, SetCardDetailsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => SetCardDetailsOpen(true)}
        className="group relative p-8 rounded-[2rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer flex flex-col items-center justify-center space-y-4"
      >
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
          <BookOpen size={28} />
        </div>
        <div className="text-center">
          <p className="text-2xl font-arabic text-emerald-500 mb-1">{tittle}</p>
          <h4 className="text-xl font-black tracking-tight">{subTittle}</h4>
        </div>
        <div className="pt-2 opacity-50 group-hover:opacity-100 transition-opacity">
          <div className="w-8 h-1 bg-emerald-500/30 rounded-full mx-auto" />
        </div>
      </div>

      <AnimatePresence>
        {cardDetailsOpen && (
          <CardDetails
            tittle={tittle}
            subTittle={subTittle}
            text={text}
            text2={text2}
            list1={list1}
            list2={list2}
            list3={list3}
            list4={list4}
            closePage={() => SetCardDetailsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

let CoreTeachings = () => {
  const callCards = [
    {
      id: 0,
      tittle: "الصلاة",
      subTittle: "Shalat",
      text: "إِنَّ ٱلصَّلَوٰةَ كَانَتْ عَلَى ٱلْمُؤْمِنِينَ كِتَٰبًۭا مَّوْقُوتًۭا",
      text2:
        "Sesungguhnya shalat itu adalah fardhu yang ditentukan waktunya atas orang-orang yang beriman.",
      list1:
        "Memperkuat Hubungan dengan Allah: Shalat adalah cara langsung untuk berkomunikasi dengan Allah dan memohon petunjuk serta rahmat-Nya.",
      list2:
        "Mensucikan Jiwa: Membantu membersihkan hati dari dosa dan menjaga diri agar tetap terikat secara spiritual.",
      list3:
        "Menanamkan Disiplin: Ketepatan waktu dalam shalat mengajarkan manajemen waktu dan konsistensi.",
      list4: `Melindungi dari Perbuatan Keji: Shalat yang teratur membantu menjauhkan diri dari perbuatan buruk, seperti dalam (Surah Al-Ankabut, 29:45): "Sesungguhnya shalat itu mencegah dari (perbuatan) keji dan mungkar."`,
    },

    {
      id: 1,
      tittle: "الصوم",
      subTittle: "Puasa (Sawm)",
      text: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
      text2:
        "Wahai orang-orang yang beriman! Diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa.",
      list1:
        "Meningkatkan Takwa: Puasa membantu Muslim mengembangkan kesadaran yang lebih kuat kepada Allah.",
      list2:
        "Disiplin Diri: Mengajarkan pengendalian diri dan kesabaran dengan menahan diri dari makan, minum, dan perilaku dosa.",
      list3:
        "Pembersihan Spiritual: Puasa menyucikan jiwa dan membantu orang beriman fokus pada ibadah dan amal saleh.",
      list4:
        "Manfaat Kesehatan: Mendorong detoksifikasi dan memberikan istirahat bagi sistem pencernaan.",
    },

    {
      id: 2,
      tittle: "الزكاة",
      subTittle: "Zakat",
      text: "خُذْ مِنْ أَمْوَٰلِهِمْ صَدَقَةًۭ تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا وَصَلِّ عَلَيْهِمْ ۖ إِنَّ صَلَوٰتَكَ سَكَنٌۭ لَّهم ۗ وَٱللَّهُ سَمِيعٌ عَلِيمٌ",
      text2:
        "Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan dan mensucikan mereka dan berdoalah untuk mereka. Sesungguhnya doa kamu itu (menjadi) ketenteraman jiwa bagi mereka. Dan Allah Maha Mendengar lagi Maha Mengetahui.",
      list1:
        "Menyucikan Harta dan Jiwa: Zakat membersihkan harta seseorang dan membantu mengembangkan kerendahan hati serta kedermawanan.",
      list2:
        "Mengurangi Kemiskinan: Membantu kaum miskin dan membutuhkan, mempromosikan kesejahteraan sosial dan mengurangi kesenjangan ekonomi.",
      list3:
        "Memperkuat Ikatan Komunitas: Berbagi harta menciptakan solidaritas dan empati dalam komunitas Muslim.",
      list4:
        "Mendatangkan Berkah: Memberikan Zakat meningkatkan keberkahan dalam harta seseorang, sebagaimana Allah berjanji untuk melipatgandakan apa yang dinafkahkannya.",
    },

    {
      id: 3,
      tittle: "حقوق الجار",
      subTittle: "Hak-Hak Tetangga",
      text: "مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّىٰ ظَنَنْتُ أَنَّهُ سَيُورِّثُهُ.",
      text2:
        "Malaikat Jibril senantiasa berwasiat kepadaku tentang tetangga, sampai aku mengira bahwa ia akan menjadikannya sebagai ahli waris.",
      list1:
        "Mempromosikan Kasih Sayang dan Empati: Menghormati tetangga mendorong pengertian, kebaikan, dan empati dalam masyarakat.",
      list2:
        "Memperkuat Ikatan Sosial: Hubungan tetangga yang baik berkontribusi pada lingkungan yang damai dan saling mendukung.",
      list3:
        "Meningkatkan Pahala: Memperlakukan tetangga dengan hormat dan ramah membawakan pahala dari Allah.",
      list4:
        "Mencegah Konflik: Menghargai hak orang lain membantu mencegah perselisihan dan menjaga keharmonisan.",
    },

    {
      id: 4,
      tittle: " الجهاد في الإسلام",
      subTittle: "Jihad dalam Islam",
      text: "وَجَاهِدُوا۟ فِى سَبِيلِ ٱللَّهِ بِأَمْوَٰلِكُمْ وَأَنفُسِكُمْ ۚ ذَٰلِكُمْ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ",
      text2:
        "Dan berjihadlah di jalan Allah dengan hartamu dan jiwamu. Yang demikian itu lebih baik bagimu, jika kamu mengetahui.",
      list1:
        "Memperkuat Iman: Jihad, bila dilakukan karena Allah, memperkuat komitmen dan iman seorang Muslim.",
      list2:
        "Membela Ummat: Jihad dapat melindungi komunitas Muslim dari ancaman eksternal dan penindasan.",
      list3:
        "Menyucikan Jiwa: Berfungsi sebagai sarana pembersihan diri dan perjuangan demi kebajikan yang lebih tinggi, termasuk kesabaran dan pengorbanan.",
      list4:
        "Mendapatkan Pahala Besar: Melakukan jihad di jalan Allah membawakan pahala spiritual yang besar dan kedekatan kepada Allah di Akhirat.",
    },

    {
      id: 6,
      tittle: " احترام الوالدين",
      subTittle: "Menghormati Orang Tua",
      text: "وَقَضىٰ رَبُّكَ أَلّا تَعبُدوا۟ إِلّا إِيّاهُ وَبِالوالِدَينِ إِحسانًۭا إِمَّا يَبلُغَنَّ عِندَكَ الكِبَرَ أَحَدُهُما أَو كِلاهُما فَلَا تَقُل لَهُما أُفٍّ وَلا تَنهَرهُما وَقُل لَهُما قَولًۭا كَرِيمًۭا",
      text2:
        "Dan Tuhanmu telah memerintahkan supaya kamu jangan menyembah selain Dia dan hendaklah kamu berbuat baik pada ibu bapakmu dengan sebaik-baiknya. Jika salah seorang di antara keduanya atau kedua-duanya sampai berumur lanjut dalam pemeliharaanmu, maka sekali-kali janganlah kamu mengatakan kepada keduanya perkataan 'ah' dan janganlah kamu membentak mereka dan ucapkanlah kepada mereka perkataan yang mulia.",
      list1:
        "Mendapatkan Ridha Allah: Menghormati dan melayani orang tua adalah cara untuk mendapatkan ridha Allah.",
      list2:
        "Memperkuat Ikatan Keluarga: Menumbuhkan lingkungan keluarga yang penuh kasih dan saling mendukung.",
      list3:
        "Menjamin Keberkahan dalam Hidup: Berbakti kepada orang tua membawa keberkahan dalam harta, kesehatan, dan kebahagiaan.",
      list4:
        "Jalan Menuju Surga: Dalam banyak hadits, Nabi SAW menyebutkan bahwa berbakti kepada orang tua adalah jalan menuju Jannah (surga).",
    },

    {
      id: 7,
      tittle: "الدخل الحلال",
      subTittle: "Penghasilan Halal",
      text: "يَا أَيُّهَا الَّذِينَ آمَنُوا۟ لَا تَأْكُلُوا۟ أَمْوَٰلَكُمْ بَيْنَكُمْ بِالْبَاطِلِ وَتُدْلُوا۟ بِهَآ إِلَىٰ ٱلْحُكَّامِ لِتَأْكُلُوا۟ فَرِيقًۭا مِّنْ أَمْوَٰلِ النَّاسِ بِالْإِثْمِ وَأَنتُمْ تَعْلَمُونَ",
      text2:
        "Wahai orang-orang yang beriman! Janganlah kamu memakan harta sesamamu dengan jalan yang batil (tidak benar), kecuali dengan jalan perniagaan yang berlaku dengan suka sama suka di antara kamu.",
      list1:
        "Kemurnian Harta: Pendapatan halal memastikan harta seseorang diperoleh dengan cara yang sah dan bebas dari dosa.",
      list2:
        "Keberkahan dalam Harta: Penghasilan halal membawa berkah, termasuk peningkatan kemakmuran dan kepuasan.",
      list3:
        "Perlindungan dari Siksa: Mencari nafkah yang halal menjaga seseorang dari adzab Allah.",
      list4:
        "Memudahkan Amal Saleh: Dengan penghasilan halal, seseorang lebih mampu berinfaq di jalan Allah, menyokong keluarga, dan membantu yang membutuhkan.",
    },

    {
      id: 8,
      tittle: "الغِيبة وَالنَّمِيمَة",
      subTittle: "Ghibah dan Adu Domba",
      text: "وَلَا يَغْتَبْ بَعْضُكُمْ بَعْضًۭا ۚ أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًۭا فَكَرِهْتُمُوهُ ۚ وَاتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ تَوَّابٌۭ رَّحِيمٌ",
      text2:
        "Dan janganlah sebahagian kamu menggunjing sebahagian yang lain. Sukakah salah seorang di antara kamu memakan daging saudaranya yang sudah mati? Maka tentulah kamu merasa jijik kepadanya. Dan bertakwalah kepada Allah. Sesungguhnya Allah Maha Penerima taubat lagi Maha Penyayang.",
      list1:
        "Melanggar Kehormatan Orang Lain: Menggunjing dan mengadu domba merusak reputasi dan martabat orang lain, yang dilarang dalam Islam.",
      list2:
        "Menuju Siksa: Mereka yang terlibat dalam ghibah berisiko mendapatkan siksa dari Allah di Hari Penghakiman.",
      list3:
        "Merusak Keharmonisan Sosial: Hal ini menyebabkan perpecahan, ketidakpercayaan, dan konflik dalam masyarakat.",
      list4:
        "Menghambat Pertumbuhan Spiritual: Perilaku tersebut mencegah seseorang dari mencapai ketakwaan sejati.",
    },

    {
      id: 9,
      tittle: "العلم في الإسلام",
      subTittle: "Ilmu dalam Islam",
      text: "يَرْفَعِ ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ مِنكُمْ وَٱلَّذِينَ أُوتُوا۟ ٱلْعِلْمَ دَرَجَٰتٍ ۗ وَٱللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
      text2:
        "Allah akan meninggikan orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu pengetahuan beberapa derajat. Dan Allah Maha Mengetahui apa yang kamu kerjakan.",
      list1:
        "Meningkatkan Iman: Memperoleh ilmu memperdalam pemahaman tentang Islam dan memperkuat hubungan kepada Allah.",
      list2:
        "Menuju Amal Saleh: Ilmu memberdayakan individu untuk bertindak sesuai ajaran Islam, mempromosikan kebenaran.",
      list3:
        "Mengangkat Derajat di Akhirat: Mereka yang mencari ilmu yang bermanfaat sangat dihargai di sisi Allah.",
      list4:
        "Mendorong Perkembangan Masyarakat: Ilmu memungkinkan individu untuk berkontribusi positif bagi masyarakat dan memajukan komunitas mereka.",
    },

    {
      id: 10,
      tittle: "الصلاة الجماعية",
      subTittle: "Shalat Berjamaah",
      text: "صَلاةُ الرَّجُلِ فِي جَمَاعَةٍ تَفْضُلُ عَلَىٰ صَلاتِهِ فِي بَيْتِهِ وَصَلاتِهِ فِي سُوقِهِ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً.",
      text2:
        "Shalat seseorang secara berjamaah lebih utama daripada shalatnya di rumah atau di pasarnya dengan selisih dua puluh tujuh derajat.",
      list1:
        "Meningkatkan Pahala: Shalat berjamaah mendatangkan pahala yang lebih tinggi dibandingkan shalat sendirian.",
      list2:
        "Memperkuat Ikatan Komunitas: Menumbuhkan rasa persatuan dan persaudaraan di antara sesama Muslim, meningkatkan kohesi sosial.",
      list3:
        "Meningkatkan Disiplin Spiritual: Shalat berjamaah membantu menanamkan keteraturan, ketepatan waktu, dan kekhusyukan dalam ibadah.",
      list4:
        "Memberikan Dukungan dan Dorongan: Beribadah bersama mendorong semangat orang lain, memperkuat iman, dan memungkinkan dukungan timbal balik dalam komunitas.",
    },

    {
      id: 11,
      tittle: "الأخلاق النبيلة",
      subTittle: "Akhlak Mulia",
      text: "وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ",
      text2: "Dan sesungguhnya engkau benar-benar berbudi pekerti yang agung.",
      list1:
        "Menumbuhkan Hubungan yang Baik: Akhlak mulia mendorong kebaikan, kejujuran, dan rasa hormat, yang mengarah pada hubungan yang lebih kuat dalam masyarakat.",
      list2:
        "Mendatangkan Ridha Allah: Seseorang dengan karakter yang baik mendapatkan cinta dan rahmat Allah, yang sangat penting bagi kesuksesan di dunia dan akhirat.",
      list3:
        "Jalan Menuju Surga: Nabi SAW menyatakan bahwa mereka yang memiliki akhlak terbaik akan menjadi yang paling dekat dengan beliau pada Hari Kiamat.",
      list4:
        "Meningkatkan Kesejahteraan Komunitas: Ketika individu mengadopsi akhlak mulia, hal itu mengarah pada masyarakat yang harmonis dan sejahtera, di mana keadilan dan kebaikan diutamakan.",
    },

    {
      id: 12,
      tittle: "الحجاب والحياء",
      subTittle: "Hijab dan Kesopanan (Haya')",
      text: "...وَقُل لِّلْمُؤْمِنَٰتِ يَغْضُضْنَ مِنْ أَبْصَارِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنْهَا وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا لِزَوْجِهِنَّ أَوْ أَبَائِهِنَّ أَوْ آٰبَاءِ زَوْجِهِنَّ",
      text2:
        "Dan katakanlah kepada para perempuan yang beriman agar mereka menjaga pandangannya, dan memelihara kemaluannya, dan janganlah menampakkan perhiasannya (auratnya), kecuali yang (biasa) terlihat. Dan hendaklah mereka menutupkan kain kerudung ke dadanya, dan janganlah menampakkan perhiasannya (auratnya), kecuali kepada suami mereka, atau ayah mereka, atau ayah suami mereka...",
      list1:
        "Melindungi Martabat Wanita: Hijab dan kesopanan menjaga kehormatan wanita dan memelihara privasinya dalam masyarakat.",
      list2:
        "Mendorong Kesucian Spiritual dan Fisik: Dengan menjaga kesopanan, individu mempertahankan kesucian tubuh dan jiwa, selaras dengan nilai-nilai Islam.",
      list3:
        "Menumbuhkan Rasa Hormat: Kesopanan membantu memastikan bahwa wanita dihormati karena karakter mereka dan bukan dijadikan objek karena penampilan mereka.",
      list4:
        "Mendekatkan Diri kepada Allah: Mengenakan hijab dan menjaga kesopanan adalah bentuk ketaatan kepada Allah, yang membawa pahala spiritual dan meningkatkan kedekatan kepada-Nya.",
    },

    {
      id: 13,
      tittle: "الرفق باليتامى",
      subTittle: "Berbuat Baik kepada Anak Yatim",
      text: "وَيَسْـَٔلُونَكَ عَنِ الْيَتَـٰمَى ۚ قُلْ إِصْلَاحٌ لَّهُمْ خَيْرٌ ۖ وَإِنْ تُخَالِطُوهُمْ فَإِخْوَٰنُكُمْ ۗ وَٱللَّهُ يَعْلَمُ ٱلْمُفْسِدَ مِنَ ٱلْمُصْلِحِ ۚ وَلَوْ شَاءَ ٱللَّهُ لَفَتَنَكُمْ ۗ إِنَّ ٱللَّهَ عَزِيزٌ حَكِيمٌ",
      text2:
        "Dan mereka bertanya kepadamu (Muhammad) tentang anak-anak yatim. Katakanlah, 'Memperbaiki keadaan mereka adalah baik. Dan jika kamu bergaul dengan mereka, maka mereka adalah saudara-saudaramu. Dan Allah mengetahui orang yang berbuat kerusakan dari orang yang berbuat kebaikan. Dan jika Allah menghendaki, niscaya Dia mendatangkan kesulitan kepadamu. Sesungguhnya Allah Mahaperkasa, Mahabijaksana.'",
      list1:
        "Mendapatkan Ridha Allah: Menunjukkan kebaikan kepada anak yatim mendatangkan keridhaan Allah dan pahala di akhirat.",
      list2:
        "Mendorong Keadilan Sosial: Membantu anak yatim memastikan bahwa mereka dirawat dan diperlakukan secara setara, menumbuhkan masyarakat yang adil dan penyayang.",
      list3:
        "Memenuhi Kewajiban Islam: Merawat anak yatim adalah tindakan kasih sayang yang sangat ditekankan dalam Al-Qur'an dan Hadits.",
      list4:
        "Jalan Menuju Surga: Nabi Muhammad SAW menyebutkan bahwa merawat anak yatim akan menjadi sarana untuk masuk surga, menjadikannya praktik utama bagi umat Islam.",
    },

    {
      id: 14,
      tittle: "أهمية الوقت",
      subTittle: "Pentingnya Waktu",
      text: "وَالْعَصْرِ إِنَّ الإِنسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
      text2:
        "Demi masa. Sungguh, manusia berada dalam kerugian, kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.",
      list1:
        "Memaksimalkan Produktivitas: Penggunaan waktu yang tepat memungkinkan individu untuk melakukan amal saleh, memenuhi kewajiban, dan mencari ilmu.",
      list2:
        "Mencapai Keseimbangan: Islam mendorong keseimbangan antara pekerjaan, ibadah, keluarga, dan waktu pribadi, membantu menjaga kehidupan yang sehat dan teratur.",
      list3:
        "Mencegah Penyesalan: Waktu adalah anugerah berharga dari Allah, dan menyia-nyiakannya akan berujung pada penyesalan, terutama pada Hari Kiamat.",
      list4:
        "Mendekatkan Diri kepada Allah: Dengan menggunakan waktu secara bijak, seseorang dapat meningkatkan ibadah, doa, dan amal saleh, sehingga mendekatkan diri kepada Allah.",
    },

    {
      id: 15,
      tittle: "الحلال والحرام في التجارة",
      subTittle: "Halal dan Haram dalam Perdagangan",
      text: "يَا أَيُّهَا الَّذِينَ آمَنُوا۟ لَا تَأْكُلُوا۟ أَمْوَٰلَكُمْ بَيْنَكُمْ بِالْبَاطِلِ وَلَا تَسْتَعْمِلُوا۟هَا فِي سُبُلِ الْفِسْقِ وَمَن يَفْعَلْ ذَٰلِكَ فَأُو۟لَـٰٓئِكَ هُمُ ٱلْظَّـٰلِمُونَ",
      text2:
        "Wahai orang-orang yang beriman! Janganlah kamu memakan harta sesamamu dengan jalan yang batil (tidak benar) atau mengirimkannya [sebagai suap] kepada para penguasa agar kamu dapat memakan sebagian harta orang lain dengan jalan dosa, padahal kamu tahu [bahwa hal itu melanggar hukum].",
      list1:
        "Menghindari Riba: Setiap transaksi yang melibatkan bunga dianggap haram. Perdagangan harus bebas dari riba agar menjadi halal.",
      list2:
        "Kejujuran dan Integritas: Perdagangan harus dilakukan dengan kejujuran, transparansi, dan keadilan, menghindari praktik tipu daya seperti penipuan dan iklan palsu.",
      list3:
        "Barang yang Diperbolehkan: Hanya barang dan jasa yang halal yang boleh diperdagangkan. Sebagai contoh, menjual alkohol atau daging babi dilarang.",
      list4:
        "Menghindari Eksploitasi: Pedagang tidak boleh mengeksploitasi orang lain melalui penetapan harga yang tidak adil, manipulasi, atau paksaan, memastikan kedua belah pihak diperlakukan secara adil.",
    },

    {
      id: 16,
      tittle: "تجنب الربا",
      subTittle: "Menghindari Riba",
      text: "يَا أَيُّهَا الَّذِينَ آمَنُوا۟ لَا تَأْكُلُوا۟ ٱلرِّبَآ أَضْعَافًا مُّدْعَفَةًۭ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
      text2:
        "Wahai orang-orang yang beriman! Janganlah kamu memakan riba dengan berlipat ganda dan bertakwalah kepada Allah agar kamu beruntung.",
      list1:
        "Melindungi Keadilan Finansial: Riba mengeksploitasi kaum miskin dan rentan, sementara menghindarinya memastikan kewajaran dan keadilan dalam transaksi ekonomi.",
      list2:
        "Meningkatkan Barakah (Keberkahan): Transaksi tanpa riba diberkahi oleh Allah, mengarah pada pertumbuhan dan kemakmuran finansial yang berkelanjutan.",
      list3:
        "Menjaga Harmoni Sosial: Dengan melarang riba, Islam mencegah konflik dan ketimpangan yang timbul dari praktik keuangan yang tidak adil.",
      list4:
        "Menumbuhkan Kepercayaan dalam Ekonomi: Menghindari riba mempromosikan sistem keuangan yang adil berdasarkan kepercayaan dan kerja sama timbal balik, yang bermanfaat bagi masyarakat secara keseluruhan.",
    },

    {
      id: 17,
      tittle: "الحيوانات في الإسلام",
      subTittle: "Hewan dalam Islam",
      text: "وَإِنَّ لَكُمْ فِي ٱلْأَنْعَـٰمِ لَعِبْرَةًۭ نُّسْقِيكُم مِّمَّا فِى بُطُونِهَا وَفِىهِا مَنَٰفِعُ لَكُمْ وَعَلَيْهَا وَفِى ٱلْبَحْرِ تَأْكُلُونَ",
      text2:
        "Dan sesungguhnya pada hewan ternak itu benar-benar terdapat pelajaran bagi kamu. Kami memberi minum kamu dari apa yang ada dalam perutnya, dan pada hewan-hewan itu terdapat banyak manfaat untukmu, dan sebagian darinya kamu makan.",
      list1:
        "Rahmat dan Kasih Sayang: Islam mendorong perlakuan terhadap hewan dengan kebaikan, rahmat, dan rasa hormat, melarang kekejaman atau bahaya yang tidak perlu.",
      list2:
        "Hewan sebagai Berkah: Hewan menyediakan rezeki, tenaga kerja, dan persahabatan, yang dianggap sebagai berkah dari Allah.",
      list3:
        "Hak-Hak Hewan: Islam memberikan hak kepada hewan, termasuk pemberian makan yang layak, tempat berteduh, dan perawatan, serta melarang segala bentuk penyiksaan.",
      list4:
        "Pertanggungjawaban pada Hari Kiamat: Nabi Muhammad SAW mengajarkan bahwa bahkan cara hewan diperlakukan akan dimintai pertanggungjawaban pada Hari Kiamat.",
    },

    {
      id: 18,
      tittle: "مفاتيح السعادة",
      subTittle: "Kunci Kebahagiaan",
      text: "مَنْ عَمِلَ صَـٰلِحًۭا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌۭ فَلَنُحْيِيَنَّهُۥ حَيَاةًۭ طَيِّبَةًۭ ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُمْ بِأَحْسَنِ مَا كَانُوا۟ يَعْمَلُونَ",
      text2:
        "Barangsiapa mengerjakan kebajikan, baik laki-laki maupun perempuan dalam keadaan beriman, maka pasti akan Kami berikan kepadanya kehidupan yang baik dan akan Kami beri balasan pahala kepada mereka dengan yang lebih baik dari apa yang telah mereka kerjakan.",
      list1:
        "Iman kepada Allah: Beriman kepada Allah dan mengikuti petunjuk-Nya membawa kedamaian batin dan kepuasan.",
      list2:
        "Syukur: Bersyukur atas nikmat Allah mengarah pada pandangan positif tentang kehidupan dan kebahagiaan yang langgeng.",
      list3:
        "Amal Saleh: Terlibat dalam perbuatan baik dan membantu orang lain membawa kepuasan dan memperkuat ikatan dengan Allah.",
      list4:
        "Sabar: Mempraktikkan kesabaran dalam menghadapi cobaan dan kesulitan membantu menjaga kedamaian dan kebahagiaan di masa-masa sulit.",
    },

    {
      id: 19,
      tittle: "العلاقات بين المسلمين وغير المسلمين",
      subTittle: "Hubungan Antara Muslim dan Non-Muslim",
      text: "لَا يَنْهَٰكُمُ ٱللَّهُ عَنِ ٱلَّذِينَ لمْ يُقَاتِلُوكُمْ فِى ٱلدِّينِ وَلَمْ يُخْرِجُوكُمْ مِنْ دِيَارِكُمْ أَنْ تَبَرُّوهُمْ وَتُقْسِطُوا۟ إِلَيْهِمْ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُقْسِطِينَ",
      text2:
        "Allah tidak melarang kamu berbuat baik dan berlaku adil terhadap orang-orang yang tidak memerangimu karena agama dan tidak mengusirmu dari negerimu. Sesungguhnya Allah menyukai orang-orang yang berlaku adil.",
      list1:
        "Koeksistensi Damai: Islam mempromosikan hubungan yang damai, mengadvokasi kewajaran, kebaikan, dan keadilan dalam berurusan dengan non-Muslim.",
      list2:
        "Rasa Hormat dan Toleransi: Umat Islam didorong untuk menghormati non-Muslim dan terlibat dalam dialog sambil tetap mempertahankan keyakinan mereka sendiri.",
      list3:
        "Membantu Sesama: Umat Islam didorong untuk membantu mereka yang membutuhkan, tanpa memandang keyakinan mereka, sebagai bentuk kasih sayang dan kemanusiaan.",
      list4:
        "Menegakkan Keadilan: Umat Islam diajarkan untuk berlaku adil kepada siapa pun, termasuk non-Muslim, memastikan kewajaran dan kesetaraan dalam semua hubungan.",
    },

    {
      id: 20,
      tittle: "مسؤوليات المسلمين تجاه الطبيعة",
      subTittle: "Tanggung Jawab Muslim terhadap Alam",
      text: "إِنَّا جَعَلْنَا فِى ٱلْأَرْضِ جَمِيعًۭا مِّنَ ٱلْمَزَٰرِعِ وَفِى سَمَاءٍۢ مِّنَ ٱلْرِّيَـٰحِ لَعَـٰلِكُمْ تَذَكَّرُونَ",
      text2:
        "Sesungguhnya dalam penciptaan langit dan bumi, silih bergantinya malam dan siang, serta makhluk-makhluk [besar] yang Dia tebarkan di bumi adalah tanda-tanda bagi orang-orang yang berpikir.",
      list1:
        "Melestarikan Lingkungan: Islam mendorong perlindungan bumi, termasuk menghemat air, menanam pohon, dan meminimalkan limbah.",
      list2:
        "Menghindari Pencemaran: Umat Islam didesak untuk menghindari kerusakan lingkungan melalui tindakan seperti mencemari air, udara, atau tanah.",
      list3:
        "Menghormati Hewan: Islam mengajarkan perlakuan yang tepat terhadap hewan, memastikan mereka tidak disiksa, dan mendorong penggunaan mereka untuk tujuan yang bermanfaat tanpa penganiayaan.",
      list4:
        "Syukur dan Amanah: Umat Islam diingatkan bahwa alam adalah amanah dari Allah, dan mereka bertanggung jawab untuk menjaga keseimbangannya serta menggunakan sumber dayanya secara bijaksana.",
    },

    {
      id: 21,
      tittle: "آداب الطعام في الإسلام",
      subTittle: "Adab Makan dalam Islam",
      text: "يَا أَيُّهَا الَّذِينَ آمَنُوا۟ كُلُوا۟ وَٱشْرَبُوا۟ وَلا تُسْرِفُوا۟ إِنَّهُۥ لَا يُحِبُّ ٱلْمُسْرِفِينَ",
      text2:
        "Wahai orang-orang yang beriman, makan dan minumlah, tetapi janganlah berlebih-lebihan. Sesungguhnya Allah tidak menyukai orang-orang yang berlebih-lebihan.",
      list1: `Membaca Bismillah Sebelum Makan: Umat Islam didorong untuk mengucapkan "Bismillah" (Dengan nama Allah) sebelum makan untuk memulai hidangan dengan keberkahan.`,
      list2:
        "Makan dengan Tangan Kanan: Dianjurkan untuk makan dengan tangan kanan, karena tangan kiri dianggap tidak sopan untuk makan.",
      list3:
        "Kesederhanaan (Moderasi): Islam mengajarkan kesederhanaan dalam makan, menghindari makan berlebihan atau membuang-buang makanan.",
      list4:
        "Berbagi Makanan: Berbagi makanan dengan orang lain, terutama mereka yang membutuhkan, sangat dianjurkan dalam Islam, mempromosikan kedermawanan dan kasih sayang.",
    },

    {
      id: 22,
      tittle: "النية الصادقة",
      subTittle: "Niat yang Ikhlas",
      text: "وَمَآ أُمِرُوا۟ا۟ إِلَّا لِيَعْبُدُوا۟ ٱللَّهَ مُخْلِصِينَ لَهُ ٱلدِّينَ حُنَفَآءَ وَيُقِيمُوا۟ ٱلصَّلَوٰةَ وَيُؤْتُوا۟ ٱلزَّكَاةَ ۚ وَذَٰلِكَ دِينُ ٱلْقَيِّمَةِ",
      text2:
        "Padahal mereka tidak disuruh kecuali supaya menyembah Allah dengan memurnikan ketaatan kepada-Nya dalam (menjalankan) agama yang lurus, dan supaya mereka mendirikan shalat dan menunaikan zakat; dan yang demikian itulah agama yang lurus.",
      list1:
        "Ibadah yang Murni: Niat yang ikhlas sangat penting untuk ibadah yang sejati. Tindakan harus dilakukan semata-mata karena Allah, bukan untuk pamer atau keuntungan duniawi.",
      list2:
        "Pembersihan Hati: Keikhlasan menyucikan hati dan memastikan bahwa semua tindakan selaras dengan iman dan pengabdian kepada Allah.",
      list3:
        "Pahala dari Allah: Tindakan yang ikhlas, meskipun kecil, akan dibalas dengan pahala yang besar oleh Allah, karena niat di baliknya adalah yang utama.",
      list4:
        "Petunjuk dalam Hidup: Keikhlasan dalam niat membawa pada petunjuk dan berkah Allah, memberikan kejelasan dan kedamaian dalam setiap aspek kehidupan.",
    },

    {
      id: 23,
      tittle: "آداب المائدة في الإسلام",
      subTittle: "Adab Meja Makan Islami",
      text: "وَكُلُوا۟ وَٱشْرَبُوا۟ وَلا تُسْرِفُوا۟ إِنَّهُۥ لَا يُحِبُّ ٱلْمُسْرِفِينَ",
      text2:
        "Wahai orang-orang yang beriman, makan dan minumlah, tetapi janganlah berlebih-lebihan. Sesungguhnya Allah tidak menyukai orang-orang yang berlebih-lebihan.",
      list1: `Mengucapkan "Bismillah": Sebelum makan, umat Islam didorong untuk mengucapkan "Bismillah" (Dengan nama Allah), mengakui berkat Allah.`,
      list2:
        "Makan dengan Tangan Kanan: Islam mengajarkan bahwa tangan kanan harus digunakan untuk makan, sementara tangan kiri umumnya dicadangkan untuk tugas-tugas lain.",
      list3:
        "Makan Secukupnya: Islam menekankan makan secukupnya, menghindari kelebihan dan kesia-siaan, serta menghargai berkah makanan.",
      list4:
        "Berbagi Makanan: Umat Islam didorong untuk berbagi makanan mereka dengan orang lain, terutama kaum miskin dan membutuhkan, mempromosikan kedermawanan dan kasih sayang.",
    },

    {
      id: 24,
      tittle: "التهجد",
      subTittle: "Tahajjud",
      text: "وَمِنَ ٱللَّيْلِ فَتَهَجَّدْ بِهِۦ نَافِلَةًۭ لَّكَ ۚ عَسَىٰٓ أَن يَبْعَثَكَ رَبُّكَ مَقَامًۭا مَّحْمُودًۭا",
      text2:
        "Dan pada sebagian malam hari shalat Tahajjud-lah kamu sebagai suatu ibadah tambahan bagimu; mudah-mudahan Tuhanmu mengangkatmu ke tempat yang terpuji.",
      list1:
        "Kedekatan dengan Allah: Tahajjud adalah sarana untuk memperkuat hubungan antara orang beriman dan Allah, karena ini adalah bentuk ibadah yang dilakukan dalam kesendirian.",
      list2:
        "Peningkatan Spiritual: Shalat di malam hari membawa kedamaian ke dalam hati dan meningkatkan kondisi spiritual seseorang, membantu orang beriman merasa lebih dekat dengan Allah.",
      list3:
        "Pengampunan Dosa: Tahajjud adalah sarana untuk mendapatkan pengampunan dosa, sebagaimana Nabi Muhammad SAW menyebutkan bahwa shalat malam adalah kesempatan untuk mendapatkan rahmat Allah.",
      list4:
        "Sarana Doa Terkabul: Tahajjud adalah waktu di mana Allah sangat menerima doa para hamba-Nya, meningkatkan kemungkinan doa tersebut dikabulkan.",
    },

    {
      id: 25,
      tittle: "الصدق",
      subTittle: "Kejujuran",
      text: "يَا أَيُّهَا الَّذِينَ آمَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَقُولُوا۟ قَوْلًۭا سَدِيدًۭا  يُصْلِحْ لَكُمْ أَعْمَٰلَكُمْ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ وَمَن يُطِعِ ٱللَّهَ وَرَسُولَهُۥ فَقَدْ فَازَ فَوْزًۭا عَظِيمًۭا",
      text2:
        "Wahai orang-orang yang beriman! Bertakwalah kamu kepada Allah dan ucapkanlah perkataan yang benar. Niscaya Allah akan memperbaiki bagimu amalan-amalanmu dan mengampuni bagimu dosa-dosamu. Dan barangsiapa menaati Allah dan Rasul-Nya, maka sungguh dia telah mendapat kemenangan yang agung.",
      list1:
        "Integritas dalam Iman: Kejujuran memperkuat iman dan kepercayaan seseorang kepada Allah, mempromosikan kehidupan yang tulus dan jujur.",
      list2:
        "Dapat Dipercaya: Bersikap jujur membangun kepercayaan antar individu, baik dalam hubungan pribadi maupun komunitas.",
      list3:
        "Perlindungan dari Dosa: Kejujuran membantu menghindari konsekuensi negatif dari berbohong dan ketidakjujuran, seperti rasa bersalah, penyesalan, dan ketidaksenangan ilahi.",
      list4:
        "Petunjuk dari Allah: Orang-orang yang jujur dibimbing ke arah kebenaran oleh Allah dan dibalas atas tindakan jujur mereka baik di dunia maupun di akhirat.",
    },

    {
      id: 26,
      tittle: "طرق تقوية الإيمان",
      subTittle: "Cara Memperkuat Iman",
      text: "إِنَّمَا ٱلْمُؤْمِنُونَ ٱلَّذِينَۤ إِذَا ذُكِرَ ٱللَّهُ وَجِلَتْ قُلُوبُهُمْ وَإِذَا سُمِعَتْۥٓ ءَايَٰتُهُۥ زَادَتْهُمْ إِيمَٰنًۭا وَعَلَىٰ رَبِّهِمْ يَتَوَكَّلُونَ",
      text2:
        "Sesungguhnya orang-orang yang beriman ialah mereka yang bila disebut nama Allah gemetarlah hati mereka, dan apabila dibacakan ayat-ayat-Nya bertambahlah iman mereka (karenanya), dan hanya kepada Tuhanlah mereka bertawakal.",
      list1:
        "Shalat Tepat Waktu: Melaksanakan shalat lima waktu secara konsisten membantu menjaga hati tetap terhubung dengan Allah dan memperkuat iman.",
      list2:
        "Membaca dan Merenungkan Al-Qur'an: Berinteraksi dengan Al-Qur'an secara rutin menambah pengetahuan dan memperdalam pemahaman tentang iman, membuat hati lebih reseptif terhadap pertumbuhan spiritual.",
      list3:
        "Berdoa (Dua): Meminta petunjuk dan kekuatan kepada Allah melalui doa yang tulus memupuk hubungan yang lebih dalam dengan-Nya.",
      list4:
        "Amal Saleh dan Sedekah: Melakukan tindakan kebaikan, membantu orang lain, dan menjaga akhlak yang baik memperkuat hati dan meningkatkan kesadaran spiritual.",
    },

    {
      id: 27,
      tittle: "المسجد الحرام",
      subTittle: "Masjidil Haram",
      text: "إِنَّمَا ٱلۡمُشۡرِكُونَ نَجِسٌۭ فَلَا يَجۡتَرِبُوا۟ ٱلۡمَسْجِدَ ٱلْحَرَامَ بَعْدَ عَامِهِۦۚ وَإِنۡ خِفْتُمْ فَقَوۡمٌۭا أَوْلَٰٓبَةًۭ كِتَٰبَ اللّهِ فَمَآ فِيهِۤۚ فَٱنقَلَبَةًۭ فَيَسْتَمْسِكُوا۟ ",
      text2:
        "Sesungguhnya orang-orang musyrik itu najis, maka janganlah mereka mendekati Masjidilharam setelah tahun ini; dan jika kamu khawatir menjadi miskin, maka Allah nanti akan memberimu kekayaan dari karunia-Nya, jika Dia menghendaki. Sesungguhnya Allah Maha Mengetahui lagi Mahabijaksana.",
      list1:
        "Tempat Suci yang Sakral: Masjidil Haram di Mekkah adalah situs paling suci dalam Islam, dan tempat ibadah pertama yang dibangun untuk umat manusia, sebagaimana disebutkan dalam Al-Qur'an.",
      list2:
        "Rumah bagi Ka'bah: Masjid ini menampung Ka'bah, struktur paling suci dalam Islam, yang menjadi arah kiblat bagi seluruh umat Islam dalam shalat.",
      list3:
        "Tujuan Haji: Masjid ini merupakan titik fokus bagi jutaan umat Islam yang melaksanakan ibadah Haji setiap tahunnya.",
      list4:
        "Signifikansi Spiritual: Masjidil Haram dianggap sebagai situs wahyu pertama bagi Nabi Muhammad SAW dan tempat dengan pahala spiritual yang sangat besar untuk shalat dan ibadah.",
    },

    {
      id: 28,
      tittle: "العدالة الاجتماعية",
      subTittle: "Keadilan Sosial",
      text: "إِنَّ ٱللَّهَ يَأْمُرُكُمۡ أَن تُؤَدُّوا۟ ٱلْأَمَٰنَٰتِ إِلَىٰٓ أَهْلِهَا وَإِذَا حَكَمْتُمْ بَيْنَ ٱلنَّاسِ أَن تَحْكُمُوا۟ بِالْعَدْلِ ۚ إِنَّ ٱللَّهَ نِعِمَّا يَعِظُكُم بِهِۦٓ إِنَّ ٱللَّهَ كَانَ سَمِيعًۭا بَصِيرًۭا",
      text2:
        "Sesungguhnya Allah menyuruh kamu menyampaikan amanat kepada yang berhak menerimanya, dan (menyuruh kamu) apabila menetapkan hukum di antara manusia supaya kamu menetapkan dengan adil. Sesungguhnya Allah memberi pengajaran yang sebaik-baiknya kepadamu. Sesungguhnya Allah adalah Maha Mendengar lagi Maha Melihat.",
      list1:
        "Kewajaran dan Kesetaraan: Islam menekankan bahwa semua individu setara di mata Allah, dan keadilan sosial memastikan perlakuan dan peluang yang sama bagi setiap orang, tanpa memandang latar belakang mereka.",
      list2:
        "Perlindungan Hak: Keadilan sosial dalam Islam mencakup perlindungan hak-hak masyarakat, memastikan bahwa setiap orang memiliki akses ke sumber daya, pendidikan, dan peluang untuk kehidupan yang bermartabat.",
      list3:
        "Menjaga Amanah: Keadilan melibatkan pemenuhan janji dan perlindungan hak-hak yang dipercayakan kepada individu, memastikan tidak ada yang dirugikan.",
      list4:
        "Distribusi Kekayaan: Islam menekankan distribusi kekayaan yang adil, mendorong amal, zakat, dan membantu kaum miskin serta membutuhkan untuk mengurangi ketimpangan dalam masyarakat.",
    },

    {
      id: 29,
      tittle: "الصبر والمثابرة",
      subTittle: "Kesabaran dan Ketabahan",
      text: "وَٱصۡبِرْ وَمَا صَبْرُكَ إِلَّا بِٱللَّهِ وَلَا تَحْزَن عَلَيْهِمْ وَلَا تَكُ فِى ضَيْقٍۢ مِّمَّا يَمْكُرُونَ",
      text2:
        "Bersabarlah (Muhammad) dan kesabaranmu itu hanyalah bersumber dari Allah. Janganlah kamu bersedih hati terhadap mereka dan janganlah kamu bersempit dada terhadap apa yang mereka tipu dayakan.",
      list1:
        "Memperkuat Iman: Kesabaran adalah tanda kepercayaan pada rencana Allah, dan itu memperkuat iman serta ketergantungan seseorang kepada-Nya selama masa-masa sulit.",
      list2:
        "Pahala Spiritual: Allah menjanjikan pahala yang sangat besar bagi mereka yang bersabar, termasuk pengampunan dan surga.",
      list3:
        "Kedamaian Batin: Kesabaran membantu dalam mencapai ketenangan mental dan kedamaian batin, memungkinkan individu untuk tetap teguh melalui cobaan dan kesulitan.",
      list4:
        "Pengembangan Karakter: Ketabahan dalam menghadapi kesulitan membangun ketangguhan dan akhlak yang baik, yang mengarah pada pertumbuhan dan perbaikan pribadi.",
    },

    {
      id: 30,
      tittle: "التوكل على الله",
      subTittle: "Tawakal kepada Allah",
      text: "وَمَن يَتَوَكَّلْ عَلَىٰ ٱللَّهِ فَهُوَ حَسۡبُهُۥۚ إِنَّ ٱللَّهَ بَٰلِغُ أَمْرِهِۦۚ قَدْ جَعَلَ ٱللَّهُ لِكُلِّ شَىۡءٍۢ قَدَرًۭا",
      text2:
        "Dan barangsiapa bertakwa kepada Allah niscaya Dia akan mengadakan baginya jalan keluar. Dan memberinya rezeki dari arah yang tiada disangka-sangkanya. Dan barangsiapa yang bertawakal kepada Allah niscaya Allah akan mencukupkan (keperluannya). Sesungguhnya Allah melaksanakan urusan yang (dikehendaki)-Nya. Sesungguhnya Allah telah mengadakan ketentuan bagi tiap-tiap sesuatu.",
      list1:
        "Bersandar pada Kebijaksanaan Ilahi: Percaya kepada Allah memungkinkan seseorang memiliki ketenangan pikiran, mengetahui bahwa segala sesuatu terjadi sesuai dengan kebijaksanaan Ilahi-Nya.",
      list2:
        "Ketangguhan Emosional: Dengan bertawakal kepada Allah, seseorang tetap teguh dan tenang dalam menghadapi tantangan hidup, memahami bahwa Allah selalu memegang kendali.",
      list3:
        "Keamanan di Saat Ketidakpastian: Ketika Anda bertawakal kepada Allah, Anda yakin bahwa Dia akan membimbing Anda melalui kesulitan dan memberikan solusi pada waktu yang tepat.",
      list4:
        "Dukungan dan Berkah Ilahi: Allah berjanji untuk mendukung mereka yang bertawakal kepada-Nya, membukakan jalan bagi mereka di tempat yang tidak mereka duga dan memberikan mereka kedamaian serta kesuksesan dalam upaya mereka.",
    },

    {
      id: 31,
      tittle: "الواجبات تجاه الزوج",
      subTittle: "Tanggung Jawab terhadap Pasangan",
      text: "وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ فَإِن كَرِهْتُمُوهُنَّ فَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيۡـًۭٔا وَيَجْعَلَ ٱللَّهُ فِيهِ خَيْرًۭا كَثِيرًۭا",
      text2:
        "Dan bergaullah dengan mereka secara patut. Kemudian bila kamu tidak menyukai mereka, (maka bersabarlah) karena mungkin kamu tidak menyukai sesuatu, padahal Allah menjadikan padanya kebaikan yang banyak.",
      list1:
        "Kebaikan dan Rasa Hormat: Sangat penting untuk memperlakukan pasangan dengan kebaikan, rasa hormat, dan kasih sayang, memenuhi kebutuhan emosional dan fisik.",
      list2:
        "Memberikan Dukungan Finansial: Suami bertanggung jawab untuk menafkahi kebutuhan istrinya, termasuk makanan, tempat tinggal, dan pakaian, dengan cara yang adil dan benar.",
      list3:
        "Kepedulian dan Dukungan Timbal Balik: Kedua pasangan bertanggung jawab untuk mendukung satu sama lain, membantu satu sama lain tumbuh secara spiritual, emosional, dan mental.",
      list4:
        "Menjaga Kejujuran dan Kepercayaan: Komunikasi yang terbuka dan jujur sangat penting dalam pernikahan, memastikan kepercayaan dan transparansi antara pasangan.",
    },

    {
      id: 32,
      tittle: "آداب التحية",
      subTittle: "Adab Mengucapkan Salam",
      text: "إِذَا حُيِّيتُم بِتَحِيَّةٍۢ فَحَيُّوا۟ بِأَحْسَنَ مِّنْهَآ أَوْ رُدُّوهَاۚ إِنَّ ٱللَّهَ كَانَ عَلَىٰ كُلِّ شَىۡءٍۢ حَسِيبًۭا",
      text2:
        "Apabila kamu dihormati dengan suatu penghormatan, maka balaslah penghormatan itu dengan yang lebih baik, atau balaslah penghormatan itu (dengan yang serupa). Sesungguhnya Allah memperhitungkan segala sesuatu.",
      list1: `Menggunakan Salam Kedamaian: Dianjurkan untuk menyapa orang lain dengan "As-Salaamu Alaikum" (Semoga keselamatan tercurah kepadamu), yang merupakan salam islami.`,
      list2: `Menanggapi Salam: Jika seseorang menyapa Anda, penting untuk meresponsnya, dan jika memungkinkan, berikan balasan yang lebih baik, seperti "Wa Alaikum As-Salaam wa Rahmatullahi wa Barakatuh".`,
      list3:
        "Tersenyum Saat Menyapa: Tersenyum saat menyapa orang lain dianjurkan dalam Islam, karena itu menyebarkan kepositifan dan niat baik.",
      list4:
        "Menyapa Semua Orang: Adalah praktik yang baik untuk menyapa semua orang, termasuk mereka yang mungkin tidak Anda kenal secara pribadi, karena hal itu memupuk rasa komunitas dan saling menghormati.",
    },

    {
      id: 33,
      tittle: "الحسد والبغضاء",
      subTittle: "Hasad dan Kebencian",
      text: "وَلَا تَمْنُوا۟ بِفَضْلِكُمۡ بَعۡضَكُمۡ عَلَىٰ بَعۡضٍۢ ۚ لِلرِّجَالِ نَصِيبٌۭ مِّمَّا اكْتَسَبُوا۟ وَلِلنِّسَآءِ نَصِيبٌۭ مِّمَّا اكْتَسَبْنَ ۖ وَسْئَلُوا۟ ٱللَّهَ مِنۢ فَضْلِهِۦٓ إِنَّ ٱللَّهَ كَانَ بِكُلِّ شَىۡءٍ عَلِيمًۭا",
      text2:
        "Dan janganlah kamu iri hati terhadap apa yang dikaruniakan Allah kepada sebagian kamu lebih banyak dari sebagian yang lain. (Karena) bagi orang laki-laki ada bagian dari apa yang mereka usahakan, dan bagi para wanita (pun) ada bagian dari apa yang mereka usahakan, dan mohonlah kepada Allah sebagian dari karunia-Nya. Sesungguhnya Allah Maha Mengetahui segala sesuatu.",
      list1:
        "Menghindari Iri Hati: Islam mendorong umat beriman untuk menghindari iri hati, karena hal itu merusak hubungan dan menyebabkan perasaan negatif. Sebaliknya, seseorang harus merasa puas dengan apa yang telah Allah berikan kepada mereka.",
      list2:
        "Mendorong Rasa Syukur: Umat Islam didorong untuk bersyukur atas nikmat yang mereka miliki dan berdoa memohon kepada Allah apa yang terbaik bagi mereka, daripada merasa iri kepada orang lain.",
      list3:
        "Mempromosikan Persaudaraan: Islam mengajarkan bahwa sesama mukmin adalah bersaudara, sehingga kebencian atau kecemburuan seharusnya tidak memiliki tempat di hati mereka.",
      list4:
        "Pengampunan dan Kebaikan: Mengatasi kebencian melibatkan menunjukkan pengampunan dan kebaikan kepada orang lain, membiarkan kedamaian dan kasih sayang berkembang di hati seseorang dan komunitas.",
    },
  ];

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Ajaran Utama" />

      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-neutral-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Ajaran Utama Islam
          </h1>
          <p className="text-white/70 max-w-lg font-medium">
            Kumpulan panduan dan pelajaran fundamental tentang prinsip-prinsip Islam untuk kehidupan sehari-hari.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {callCards.map((callCard) => (
          <div key={callCard.id}>
            <Card
              tittle={callCard.tittle}
              subTittle={callCard.subTittle}
              text={callCard.text}
              text2={callCard.text2}
              list1={callCard.list1}
              list2={callCard.list2}
              list3={callCard.list3}
              list4={callCard.list4}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoreTeachings;
