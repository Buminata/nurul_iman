import { useState, useRef } from "react";
import { X, Play, Plus, ChevronLeft, ChevronRight, ExternalLink, Sparkles, Book } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

const PlayByte = ({ video, closePage }) => {
  const isYouTube = video && (video.includes("youtube.com") || video.includes("youtu.be"));

  const getEmbedUrl = (url) => {
    if (!url) return "";
    let id = "";
    if (url.includes("v=")) {
      id = url.split("v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      id = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("embed/")) {
      return url;
    }
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/95 backdrop-blur-xl"
        onClick={closePage}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-[400px] aspect-[9/16] bg-black rounded-[3rem] overflow-hidden shadow-2xl border border-white/10"
      >
        <button
          onClick={closePage}
          className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all z-10 backdrop-blur-md"
        >
          <X size={20} />
        </button>

        {isYouTube ? (
          <iframe
            className="w-full h-full"
            src={getEmbedUrl(video)}
            title="Byte Player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            className="w-full h-full object-cover"
            src={video}
            controls
            autoPlay
          />
        )}
      </motion.div>
    </div>
  );
};

function Bytes() {
  const [showAlert, setShowAlert] = useState(false);

  const wikipediaServices = [
    { id: 1, text: "Sejarah Islam", path: "https://id.wikipedia.org/wiki/Sejarah_Islam" },
    { id: 2, text: "Studi Islam", path: "https://id.wikipedia.org/wiki/Studi_Islam" },
    { id: 3, text: "Tokoh Islam", path: "https://id.wikipedia.org/wiki/Daftar_tokoh_Islam" },
    { id: 4, text: "Madrasah", path: "https://id.wikipedia.org/wiki/Madrasah" },
    { id: 5, text: "Ulumul Qur'an", path: "https://id.wikipedia.org/wiki/Ulumul_Qur%27an" },
    { id: 6, text: "Pendidikan Islam", path: "https://id.wikipedia.org/wiki/Pendidikan_Islam" },
  ];

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Bytes Islami" />

      {/* Hero Section */}
      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-neutral-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 via-black/20 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <div className="flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-widest">
            <Sparkles size={14} className="text-yellow-400" />
            Video Pendek
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">
            Inspirasi <span className="text-emerald-400">Islam</span>
          </h1>
          <p className="text-white/70 max-w-lg font-medium">
            Temukan video pendek inspiratif untuk menemani dan memberi semangat pada hari Anda.
          </p>
        </div>

        <button
          onClick={() => setShowAlert(true)}
          className="absolute bottom-8 right-8 p-4 bg-emerald-500 text-white rounded-2xl shadow-xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all group"
        >
          <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      <BytesSection />

      {/* Wikipedia Section */}
      <div className="space-y-8 pt-12">
        <div className="flex items-center gap-3 px-2">
          <div className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl text-emerald-500">
            <Book size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">Pelajari Lebih Lanjut</h3>
            <p className="text-sm text-neutral-500 font-medium">Referensi terpercaya dari Wikipedia</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wikipediaServices.map((service) => (
            <a
              key={service.id}
              href={service.path}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-[2rem] theme-card border transition-all hover:shadow-xl hover:-translate-y-1 flex items-center justify-between"
            >
              <h4 className="font-bold text-lg group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{service.text}</h4>
              <div className="p-2 rounded-full group-hover:bg-emerald-500 group-hover:text-white transition-all">
                <ExternalLink size={16} />
              </div>
            </a>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showAlert && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setShowAlert(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white dark:bg-neutral-900 rounded-[3rem] p-10 shadow-2xl text-center space-y-6"
            >
              <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto">
                <Sparkles size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black">Login Diperlukan</h3>
                <p className="text-neutral-500 dark:text-neutral-400 font-medium">
                  Untuk mengunggah video, Anda perlu masuk ke akun Edufaith Anda terlebih dahulu.
                </p>
              </div>
              <button
                onClick={() => setShowAlert(false)}
                className="w-full py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:opacity-90 transition-opacity"
              >
                Mengerti
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const Byte = ({
  image,
  video,
  views,
  description,
  name,
}) => {
  const [playMusicOpen, setPlayMusicOpen] = useState(false);

  const getThumbnail = (url) => {
    if (!url) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;
    return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : "";
  };

  const thumbnail = image || getThumbnail(video);

  return (
    <>
      <motion.div
        layout
        className="shrink-0 w-64 snap-start group relative h-96 rounded-[2.5rem] overflow-hidden theme-card border shadow-lg hover:shadow-2xl transition-all cursor-pointer"
        onClick={() => setPlayMusicOpen(true)}
      >
        <img
          src={thumbnail}
          alt="Byte content"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay info */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 space-y-2">
          <div className="flex items-center gap-1.5 text-white/90 text-[10px] font-black uppercase tracking-widest bg-emerald-500/80 backdrop-blur-md w-fit px-2.5 py-1 rounded-full">
            <Play size={10} fill="currentColor" />
            {views} Views
          </div>
          <p className="text-white font-bold text-sm leading-tight line-clamp-2 uppercase tracking-tight">
            {description}
          </p>
        </div>

        <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>

      <AnimatePresence>
        {playMusicOpen && (
          <PlayByte
            name={name}
            description={description}
            video={video}
            closePage={() => setPlayMusicOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function BytesSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 300 : scrollLeft + 300;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const bytesData = [
    { views: "1.2M", description: "Indahnya Ibadah Haji di Baitullah", video: "https://www.youtube.com/watch?v=avQA7hq1Tj0" },
    { views: "850K", description: "Maher Zain - Wa Heshna (Official Video)", video: "https://www.youtube.com/watch?v=BiGVVAP3KsQ" },
    { views: "2.5M", description: "Muhammad Nabina - Mohamed Tarek", video: "https://www.youtube.com/watch?v=e4sJ27_B36E" },
    { views: "500K", description: "Sholawat Qamarun - Mostafa Atef", video: "https://www.youtube.com/watch?v=djRccmk6reU" },
    { views: "1.1M", description: "Assalamu Alayka Ya Rasool Allah", video: "https://www.youtube.com/watch?v=7kzT-1vaolM" },
    { views: "900K", description: "Ya Nabi Salam Alayka - Maher Zain", video: "https://www.youtube.com/watch?v=Vqfy4ScRXFQ" },
    { views: "750K", description: "Mawlaya Salli Wa Sallim", video: "https://www.youtube.com/watch?v=uqaKaUVV4v0" },
    { views: "600K", description: "Radhitu Billahi Rabba", video: "https://www.youtube.com/watch?v=ztqpKhMIVCs" },
    { views: "450K", description: "Huwa Ahmadun - Maher Zain", video: "https://www.youtube.com/watch?v=2l5LxE3a1lo" },
    { views: "2M", description: "Kisah Inspiratif Umar bin Khattab", video: "https://www.youtube.com/watch?v=MXTDwzYJLsk" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-400">Trending Sekarang</h3>
        <div className="flex items-center gap-2">
          <button onClick={() => scroll('left')} className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => scroll('right')} className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide"
      >
        {bytesData.map((byte, index) => (
          <Byte key={index} {...byte} />
        ))}
      </div>
    </div>
  );
}

export default Bytes;
