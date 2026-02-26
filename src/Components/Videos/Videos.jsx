import { useState, useEffect } from "react";
import { X, Play, Heart, Eye, Crown, Info, Sparkles, Clock, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

const PlayVideo = ({ video, closePage }) => {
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
        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        onClick={closePage}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-5xl aspect-video bg-black rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
      >
        <button
          onClick={closePage}
          className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all z-10 backdrop-blur-md"
        >
          <X size={24} />
        </button>

        {isYouTube ? (
          <iframe
            className="w-full h-full"
            src={getEmbedUrl(video)}
            title="Video Player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <video
            className="w-full h-full"
            src={video}
            controls
            autoPlay
          />
        )}
      </motion.div>
    </div>
  );
};

const VideoCard = ({ image, text, likesNum, views, video, duration }) => {
  const [playVideoOpen, setPlayVideoOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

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
        className="group relative flex flex-col rounded-[2.5rem] theme-card border overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1"
      >
        <div
          className="relative aspect-video overflow-hidden cursor-pointer"
          onClick={() => setPlayVideoOpen(true)}
        >
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={thumbnail}
            alt={text}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-all duration-300">
              <Play size={24} fill="currentColor" />
            </div>
          </div>
          <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-white text-[10px] font-bold">
            {duration}
          </div>
        </div>

        <div className="p-6 space-y-4">
          <h4 className="font-black text-lg leading-tight group-hover:text-emerald-500 transition-colors line-clamp-2">
            {text}
          </h4>

          <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-4">
              <button
                onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
                className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isLiked ? 'text-rose-500' : 'hover:text-neutral-900 dark:hover:text-white'}`}
              >
                <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
                {likesNum}
              </button>
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <Eye size={14} />
                {views}
              </div>
            </div>
            <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors">
              <Share2 size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {playVideoOpen && (
          <PlayVideo
            video={video}
            closePage={() => setPlayVideoOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function Videos() {
  const [activeSection, setActiveSection] = useState("Home");
  const [loading, setLoading] = useState(true);
  const [playVideoOpen, setPlayVideoOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const videosData = {
    Home: [
      { text: "Belajar Shalat bagi Pemula", likesNum: "100rb", views: "5M", duration: "12:45", video: "https://www.youtube.com/watch?v=LH4Te_KiILY" },
      { text: "Zikir Penenang Hati & Pikiran", likesNum: "250rb", views: "12M", duration: "30:00", video: "https://www.youtube.com/watch?v=h05P4b8R8eg" },
      { text: "Tata Cara Berwudhu Sesuai Sunnah", likesNum: "75rb", views: "3M", duration: "08:15", video: "https://www.youtube.com/watch?v=GOxOBUVXcp0" },
      { text: "Kisah Inspiratif Nabi Muhammad SAW", likesNum: "500kb", views: "15M", duration: "15:20", video: "https://www.youtube.com/watch?v=MXTDwzYJLsk" },
      { text: "Indahnya Pemandangan Mekah & Madinah", likesNum: "120kb", views: "4M", duration: "10:00", video: "https://www.youtube.com/watch?v=avQA7hq1Tj0" },
      { text: "Maher Zain - Rahmatun Lil'Alameen", likesNum: "1M", views: "100M", duration: "04:30", video: "https://www.youtube.com/watch?v=QlmzLvkGUFE" }
    ],
    Featured: [
      { text: "Panduan Lengkap Puasa Ramadhan", likesNum: "25kb", views: "1M", duration: "20:00", video: "https://www.youtube.com/watch?v=nbwScQ8TwZo" },
      { text: "Makna Hari Raya Idul Fitri", likesNum: "10kb", views: "500kb", duration: "12:00", video: "https://www.youtube.com/watch?v=6pW_pEn4q78" }
    ]
  };

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Pojok Video" />

      {/* Hero Section */}
      <div className="relative h-64 md:h-96 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-neutral-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 via-black/20 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-6 text-center">
          <div className="flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-xs font-black uppercase tracking-[0.2em]">
            <Sparkles size={14} className="text-yellow-400" />
            Sinema Islami
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none mb-2 uppercase">
            Edukasi <span className="text-emerald-400">Visual.</span>
          </h1>
          <p className="text-white/60 max-w-xl text-lg font-medium">
            Kumpulan video pilihan untuk menambah wawasan keislaman, motivasi, dan ketenangan jiwa Anda.
          </p>
        </div>
      </div>

      {/* Modern Tabs */}
      <div className="flex items-center gap-2 p-2 bg-neutral-100 dark:bg-neutral-900 rounded-3xl w-fit mx-auto border border-neutral-200 dark:border-neutral-800">
        {["Beranda", "Unggulan", "Shorts", "Premium"].map((section) => {
          const sectionKey = { "Beranda": "Home", "Unggulan": "Featured", "Shorts": "Shorts", "Premium": "Premium" }[section];
          const isActive = activeSection === sectionKey;
          return (
            <button
              key={section}
              onClick={() => setActiveSection(sectionKey)}
              className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${isActive
                ? "bg-white dark:bg-neutral-800 text-emerald-500 shadow-xl border border-neutral-200 dark:border-neutral-700"
                : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                }`}
            >
              {section}
            </button>
          );
        })}
      </div>

      <div className="space-y-12">
        <AnimatePresence mode="wait">
          {(activeSection === "Home" || activeSection === "Featured") && (
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {videosData[activeSection].map((video, idx) => (
                  <VideoCard key={idx} {...video} />
                ))}
              </div>
            </motion.div>
          )}

          {(activeSection === "Shorts" || activeSection === "Premium") && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-32 text-center space-y-8"
            >
              <div className="w-24 h-24 rounded-[2rem] bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-300 dark:text-neutral-700 border border-neutral-200 dark:border-neutral-700">
                {activeSection === "Premium" ? <Crown size={48} /> : <Play size={48} />}
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-black uppercase tracking-tighter">Segera Hadir</h2>
                <p className="text-neutral-500 font-medium max-w-sm mx-auto text-lg leading-relaxed">
                  Tim kami sedang mempersiapkan konten eksklusif untuk kategori {activeSection}.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {playVideoOpen && (
          <PlayVideo
            video={selectedVideo}
            closePage={() => setPlayVideoOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Videos;
