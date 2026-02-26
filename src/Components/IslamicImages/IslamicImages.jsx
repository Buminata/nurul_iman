import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Share2, Download, Heart, Bookmark, Flag, ChevronLeft } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTelegram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import Nav from "../Navbar/Nav";
import "./IslamicImages.css";

export const OpenImage = ({ image, description, closePage }) => {
  const [loveCount, setLoveCount] = useState(Math.floor(Math.random() * 500) + 100);
  const [isLoved, setIsLoved] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const handleDownload = async () => {
    try {
      const response = await fetch(image);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `edufaith-islamic-photo-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      window.open(image, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
        onClick={closePage}
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-6xl bg-white dark:bg-neutral-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row h-full max-h-[90vh]"
      >
        <button
          onClick={closePage}
          className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md flex items-center justify-center transition-all"
        >
          <X size={24} />
        </button>

        <div className="w-full lg:w-[65%] h-[40vh] lg:h-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center relative group">
          <img className="w-full h-full object-contain p-4" src={image} alt={description} />
        </div>

        <div className="flex-1 p-8 md:p-12 overflow-y-auto space-y-10 flex flex-col bg-white dark:bg-neutral-900">
          <div className="space-y-4">
            <div className="inline-flex px-4 py-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-emerald-500/20">
              Koleksi Islami
            </div>
            <h3 className="text-3xl font-black tracking-tighter">Detail Foto</h3>
            <p className="text-neutral-500 dark:text-neutral-400 text-lg leading-relaxed">
              Foto berkualitas tinggi ini menampilkan keindahan seni, arsitektur, dan momen religius Islami yang menenangkan.
            </p>
          </div>

          <div className="flex items-center justify-between py-6 border-y border-neutral-100 dark:border-neutral-800">
            <div className="flex items-center gap-4">
              <button
                onClick={() => { setIsLoved(!isLoved); setLoveCount(prev => isLoved ? prev - 1 : prev + 1); }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl transition-all font-bold text-sm ${isLoved ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:bg-rose-50 dark:hover:bg-rose-500/10'}`}
              >
                <Heart size={18} fill={isLoved ? "currentColor" : "none"} />
                {loveCount}
              </button>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl transition-all font-bold text-sm ${isSaved ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'}`}
              >
                <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
                {isSaved ? "Tersimpan" : "Simpan"}
              </button>
            </div>

            <button
              onClick={() => setShowShare(!showShare)}
              className="w-12 h-12 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all"
            >
              <Share2 size={20} />
            </button>
          </div>

          <div className="mt-auto space-y-4">
            <button
              onClick={handleDownload}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
            >
              <Download size={20} />
              Unduh Versi HD
            </button>
            <button className="w-full py-4 text-neutral-400 hover:text-rose-500 font-bold transition-colors flex items-center justify-center gap-2">
              <Flag size={16} />
              Laporkan Konten
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showShare && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 z-[60] bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md flex flex-col items-center justify-center p-12"
            >
              <button onClick={() => setShowShare(false)} className="absolute top-8 right-8 text-neutral-400 hover:text-rose-500 transition-colors">
                <X size={32} />
              </button>
              <h4 className="text-4xl font-black tracking-tighter mb-10">Bagikan Foto</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-2xl">
                {[
                  { icon: faFacebook, name: "Facebook", color: "hover:bg-blue-600" },
                  { icon: faInstagram, name: "Instagram", color: "hover:bg-pink-600" },
                  { icon: faWhatsapp, name: "WhatsApp", color: "hover:bg-green-600" },
                  { icon: faTelegram, name: "Telegram", color: "hover:bg-sky-500" }
                ].map(social => (
                  <button key={social.name} className={`flex flex-col items-center justify-center gap-4 p-8 rounded-3xl bg-neutral-100 dark:bg-neutral-800 ${social.color} hover:text-white transition-all font-bold group`}>
                    <FontAwesomeIcon icon={social.icon} size="2x" />
                    <span className="text-xs uppercase tracking-widest">{social.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const ImageItem = ({ image }) => {
  const [imgLoading, setImgLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="group relative aspect-square md:aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer theme-card border transition-all hover:shadow-2xl hover:-translate-y-2"
      >
        {imgLoading && (
          <div className="absolute inset-0 bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
        )}
        <img
          className={`h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 ${imgLoading ? 'opacity-0' : 'opacity-100'}`}
          src={image}
          onLoad={() => setImgLoading(false)}
          alt="Islamic Content"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
            <Download size={20} />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <OpenImage
            image={image}
            closePage={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const IslamicImages = () => {
  const [activeSection, setActiveSection] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const sections = [
    { label: "Semua", id: "All" },
    { label: "Makkah", id: "Macca" },
    { label: "Madinah", id: "Madina" },
    { label: "Kaligrafi", id: "Calligraphy" },
    { label: "Wallpaper", id: "Wallpapers" }
  ];

  const imageData = {
    All: [
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000",
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000",
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1000",
      "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000",
      "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000",
      "https://images.unsplash.com/photo-1597935258735-e254c1839512?q=80&w=1000",
      "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=1000",
      "https://images.unsplash.com/photo-1518335016008-629fac36f1c7?q=80&w=1000"
    ],
    Macca: [
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000",
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000",
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1000",
      "https://images.unsplash.com/photo-1537772331501-196d27453531?q=80&w=1000"
    ],
    Madina: [
      "https://images.unsplash.com/photo-1597935258735-e254c1839512?q=80&w=1000",
      "https://images.unsplash.com/photo-1561085292-23f20d31c440?q=80&w=1000",
      "https://images.unsplash.com/photo-1584441405886-bc91971e8f4f?q=80&w=1000",
      "https://images.unsplash.com/photo-1595261821422-79354eef588b?q=80&w=1000"
    ],
    Calligraphy: [
      "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=1000",
      "https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?q=80&w=1000",
      "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=1000",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000"
    ],
    Wallpapers: [
      "https://images.unsplash.com/photo-1518335016008-629fac36f1c7?q=80&w=1000",
      "https://images.unsplash.com/photo-1591294100785-81d39c633c6a?q=80&w=1000",
      "https://images.unsplash.com/photo-1513104806183-50b52358bc7f?q=80&w=1000",
      "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?q=80&w=1000"
    ]
  };

  const getFilteredImages = () => {
    const list = imageData[activeSection] || [];
    if (!searchQuery) return list;
    // In a real app we'd filter by metadata, here we just filter if we had tags. 
    // For now searching 'all' returns all etc.
    return list;
  };

  const currentImages = getFilteredImages();

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Galeri Islami" />

      <section className="relative h-[450px] flex flex-col justify-center px-8 md:px-16 rounded-[4rem] overflow-hidden group">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=2000')" }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-2xl space-y-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
              Inspirasi <br />
              <span className="text-emerald-400">Dalam Gambar.</span>
            </h1>
            <p className="text-white/70 text-lg font-medium">
              Temukan ribuan foto islami berkualitas tinggi gratis untuk kebutuhan konten Anda.
            </p>
          </motion.div>

          <div className="relative group/input max-w-md">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 group-focus-within/input:text-emerald-400 transition-all" />
            <input
              type="text"
              placeholder="Cari foto islami..."
              className="w-full bg-white/10 backdrop-blur-xl border border-white/20 text-white pl-16 pr-8 py-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all placeholder:text-white/40 font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-10">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`px-8 py-3.5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeSection === s.id
                ? "bg-emerald-500 text-white shadow-xl shadow-emerald-500/20"
                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {currentImages.map((img, idx) => (
            <ImageItem key={idx} image={img} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IslamicImages;
