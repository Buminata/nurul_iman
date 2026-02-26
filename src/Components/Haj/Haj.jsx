import { Play, ExternalLink, ArrowRight, MapPin, Sparkles, Heart } from "lucide-react";
import Nav from "../Navbar/Nav";
import "./Haj.css";

function Haj() {
  const rituals = [
    { title: "Ihram", desc: "Niat tulus disertai kesucian dan pakaian khusus.", icon: <Sparkles size={20} /> },
    { title: "Tawaf", desc: "Berputar tujuh kali mengelilingi Ka'bah.", icon: <ArrowRight size={20} /> },
    { title: "Sa'i", desc: "Berlari kecil antara Shafa dan Marwah.", icon: <ArrowRight size={20} /> },
    { title: "Wukuf", desc: "Berdoa dan memohon ampunan di Padang Arafah.", icon: <Heart size={20} /> },
    { title: "Lontar Jumrah", desc: "Melempar kerikil sebagai simbol menolak setan.", icon: <ArrowRight size={20} /> },
    { title: "Tahallul", desc: "Mencukur rambut sebagai bagian akhir ritual.", icon: <ArrowRight size={20} /> },
  ];

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Panduan Haji" />

      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 z-0">
          <iframe
            className="w-full h-full object-cover scale-150 pointer-events-none"
            src="https://www.youtube.com/embed/avQA7hq1Tj0?autoplay=1&loop=1&mute=1&playlist=avQA7hq1Tj0&controls=0&showinfo=0&rel=0"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title="Hajj Background Video"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-8 space-y-6">
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
            Panduan Haji<br />
            <span className="text-emerald-400">Dalam Islam</span>
          </h1>
          <p className="max-w-xl text-white/80 text-lg font-medium">
            Pelajari rukun, ritual, dan makna spiritual dari perjalanan suci menuju Baitullah.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-emerald-500/20">
              Mulai Belajar <ArrowRight size={20} />
            </button>
            <a
              href="https://www.youtube.com/watch?v=avQA7hq1Tj0"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all"
            >
              <Play size={20} fill="currentColor" /> Tonton di YouTube
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-black tracking-tight" dir="rtl">
              ما هو الحج في الإسلام؟
            </h2>
            <h3 className="text-4xl font-black tracking-tighter text-emerald-500">Apa itu Haji?</h3>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed">
              Haji adalah salah satu dari lima rukun Islam, dan wajib bagi setiap muslim yang mampu secara finansial dan fisik sekali seumur hidup.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {rituals.map((ritual, idx) => (
              <div key={idx} className="p-6 rounded-3xl theme-card border group hover:border-emerald-500/50 transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {ritual.icon}
                </div>
                <h4 className="text-lg font-black mb-1">{ritual.title}</h4>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium">{ritual.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl">
            <img
              className="w-full h-[400px] object-cover transition-transform duration-1000 group-hover:scale-110"
              src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000"
              alt="Hajj Rituals"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-bottom p-8">
              <div className="mt-auto">
                <p className="text-white/80 font-bold text-sm uppercase tracking-widest mb-2">Makna Spiritual</p>
                <p className="text-white text-xl font-black">Pembaruan Iman & Persatuan Umat</p>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-emerald-500/5 border border-emerald-500/10 space-y-4">
            <div className="flex items-center gap-3 text-emerald-500 font-black uppercase tracking-widest text-xs">
              <MapPin size={16} />
              Tempat Suci
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed">
              Mengunjungi tempat bersejarah seperti Gua Hira, Jabal Rahmah, dan melaksanakan ziarah dengan penuh kekhusyukan untuk mempertebal rasa solidaritas antar sesama Muslim.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Haj;
