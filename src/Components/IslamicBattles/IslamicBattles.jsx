import { useState } from "react";
import { X, Swords, Shield, Users, Landmark, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

const BattleDetail = ({
  tittle,
  list1,
  list2,
  list3,
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  closePage,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
        className="relative w-full max-w-4xl bg-white dark:bg-neutral-900 rounded-[3rem] p-8 md:p-14 shadow-2xl overflow-y-auto max-h-[90vh] space-y-12"
      >
        <button
          onClick={closePage}
          className="absolute top-8 right-8 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="space-y-6 text-center">
          <div className="mx-auto w-16 h-16 rounded-3xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
            <Swords size={32} />
          </div>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">{tittle}</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[list1, list2, list3].map((item, idx) => (
              <span key={idx} className="px-5 py-2 bg-neutral-100 dark:bg-neutral-800 text-[10px] font-black uppercase tracking-widest rounded-full border border-neutral-200 dark:border-neutral-700">
                {item.replace('?', '')}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Landmark, text: text1 },
            { icon: Users, text: text2 },
            { icon: Target, text: text3 },
            { icon: Shield, text: text4 },
            { icon: Swords, text: text5 },
            { icon: BookOpen, text: text6 }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-[2rem] bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800 hover:border-emerald-500/30 transition-colors">
              <p className="text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed italic">"{item.text}"</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const BattleCard = ({
  tittle,
  list1,
  list2,
  list3,
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  image,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="group relative overflow-hidden rounded-[3rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
      >
        <div className="aspect-[16/9] overflow-hidden relative">
          <img
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
            src={image}
            alt={tittle}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
            <div className="px-6 py-2 bg-emerald-500 text-white rounded-full font-black text-xs uppercase tracking-widest">
              Pelajari Kisah
            </div>
          </div>
        </div>
        <div className="p-10 space-y-4">
          <div className="flex items-center gap-3 text-emerald-500 font-black text-[10px] uppercase tracking-[0.2em]">
            <Swords size={16} />
            Pertempuran Bersejarah
          </div>
          <h2 className="text-3xl font-black tracking-tighter uppercase">{tittle}</h2>
          <p className="text-neutral-500 font-medium line-clamp-2 leading-relaxed">
            {text1}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <BattleDetail
            tittle={tittle}
            list1={list1}
            list2={list2}
            list3={list3}
            text1={text1}
            text2={text2}
            text3={text3}
            text4={text4}
            text5={text5}
            text6={text6}
            closePage={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// Dummy BookOpen from lucide-react if needed (since I used it in map)
import { BookOpen } from "lucide-react";

function IslamicBattles() {
  const battles = [
    {
      id: 0,
      tittle: "Perang Badr",
      list1: "Latar Belakang?",
      list2: "Pasukan?",
      list3: "Kemenangan?",
      text1: "Perang Badr adalah pertempuran besar pertama umat Islam melawan kafir Quraisy pada 17 Ramadhan 2 H.",
      text2: "Meski hanya berjumlah 313 personil, pasukan Muslim berhasil mengalahkan 1.000 pasukan Quraisy.",
      text3: "Kemenangan ini membuktikan kekuatan iman dan pertolongan Allah SWT (Yaumul Furqan).",
      text4: "Para pemimpin penting seperti Hamzah bin Abdul Muthalib menunjukkan keberanian luar biasa.",
      text5: "Sebelas ribu kilometer perjalanan tak menyurutkan semangat juang para sahabat Nabi.",
      text6: "Kemenangan ini mengubah peta kekuatan politik di semenanjung Arab saat itu.",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000"
    },
    {
      id: 1,
      tittle: "Perang Uhud",
      list1: "Bukit Uhud?",
      list2: "Pasukan Pemanah?",
      list3: "Kesabaran?",
      text1: "Terjadi di Bukit Uhud pada tahun 3 Hijriah sebagai ajang balas dendam kaum Quraisy.",
      text2: "Umat Islam hampir menang, namun pasukan pemanah meninggalkan posisi mereka di bukit.",
      text3: "Kesalahan strategis ini dimanfaatkan Khalid bin Walid untuk menyerang balik.",
      text4: "Sayyidina Hamzah gugur sebagai Sayyidush Syuhada dalam pertempuran sengit ini.",
      text5: "Rasulullah SAW terluka, namun tetap teguh memimpin dan menyatukan pasukan.",
      text6: "Perang ini memberikan pelajaran berharga tentang ketaatan penuh pada perintah Rasul.",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000"
    },
    {
      id: 2,
      tittle: "Perang Khandaq",
      list1: "Parit?",
      list2: "Pengepungan?",
      list3: "Strategi Salman?",
      text1: "Perang Ahzab atau Khandaq terjadi pada 5 Hijriah melawan koalisi besar pasukan kafir.",
      text2: "Salman Al-Farisi memberikan ide brilian untuk menggali parit di sekeliling Madinah.",
      text3: "Pasukan koalisi tidak sanggup menembus pertahanan parit selama berminggu-minggu.",
      text4: "Pertolongan Allah datang melalui angin kencang yang menghancurkan tenda-tenda musuh.",
      text5: "Kemenangan ini mengakhiri upaya besar kaum Quraisy untuk menghancurkan Madinah.",
      text6: "Umat Islam membuktikan bahwa strategi kreatif dan kesabaran adalah kunci kesuksesan.",
      image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=1000"
    }
  ];

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Sejarah Perang Islam" />

      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group bg-neutral-900 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/40 via-black/20 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
            Jejak <span className="text-emerald-400">Pahlawan</span>
          </h1>
          <p className="text-white/60 max-w-xl font-medium text-lg leading-relaxed">
            Menelusuri kisah perjuangan Rasulullah dan para sahabat dalam mempertahankan aqidah dan syiar Islam.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {battles.map((battle) => (
          <BattleCard key={battle.id} {...battle} />
        ))}
      </div>
    </div>
  );
}

export default IslamicBattles;
