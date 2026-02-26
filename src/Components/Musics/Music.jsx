import { useState } from "react";
import { X, Play, Music as MusicIcon, Youtube, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Navbar/Nav";

const PlayMusic = ({
  name,
  description,
  audio,
  closePage,
}) => {
  const isYouTube = audio.includes("youtube.com") || audio.includes("youtu.be");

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
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={closePage}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-xl bg-white dark:bg-neutral-900 rounded-[3rem] p-8 md:p-12 shadow-2xl space-y-8 overflow-hidden"
      >
        <button
          onClick={closePage}
          className="absolute top-8 right-8 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-3xl font-black tracking-tight">{name}</h3>
            <p className="text-neutral-500 font-medium">{description}</p>
          </div>

          <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-neutral-100 dark:bg-neutral-800 group">
            {isYouTube ? (
              <iframe
                className="w-full h-full"
                src={getEmbedUrl(audio)}
                title="YouTube player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center space-y-6 p-8">
                <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-pulse">
                  <MusicIcon size={40} />
                </div>
                <audio
                  className="w-full custom-audio-player"
                  src={audio}
                  autoPlay
                  controls
                />
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const EachMusic = ({ name, description, audio, image }) => {
  const [playMusicOpen, setPlayMusicOpen] = useState(false);

  const getThumbnail = (url) => {
    if (!url) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;
    return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : "";
  };

  const thumbnail = image || getThumbnail(audio);
  const isYouTube = audio.includes("youtube.com") || audio.includes("youtu.be");

  return (
    <>
      <div
        onClick={() => setPlayMusicOpen(true)}
        className="group relative p-6 rounded-[2.5rem] theme-card border transition-all hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
      >
        <div className="flex items-center gap-6">
          <div className="relative shrink-0">
            <img
              className="w-20 h-20 rounded-[1.5rem] object-cover shadow-lg group-hover:scale-105 transition-transform duration-500"
              src={thumbnail || "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&q=80"}
              alt={name}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors rounded-[1.5rem] flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-xl flex items-center justify-center text-emerald-600 scale-0 group-hover:scale-100 transition-transform">
                <Play size={16} fill="currentColor" />
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-1">
            <h4 className="font-black text-xl tracking-tight truncate group-hover:text-emerald-500 transition-colors">
              {name}
            </h4>
            <p className="text-neutral-500 dark:text-neutral-400 font-medium text-sm truncate">
              {description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${isYouTube ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                {isYouTube ? 'YouTube' : 'MP3'}
              </span>
            </div>
          </div>

          <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity pr-2">
            <ExternalLink size={20} className="text-neutral-400" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {playMusicOpen && (
          <PlayMusic
            name={name}
            description={description}
            audio={audio}
            closePage={() => setPlayMusicOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function Music() {
  const musicList = [
    {
      name: "Maher Zain",
      description: "Wa heshna ya rasullallah",
      audio: "https://www.youtube.com/watch?v=BiGVVAP3KsQ",
    },
    {
      name: "Maher Zain",
      description: "Radhitu be'Allah Raba",
      audio: "https://www.youtube.com/watch?v=ztqpKhMIVCs",
    },
    {
      name: "Maher Zain",
      description: "Huwa Ahmadun wa Muhammad",
      audio: "https://www.youtube.com/watch?v=2l5LxE3a1lo",
    },
    {
      name: "Maher Zain",
      description: "Barakallahu lakuma",
      audio: "https://www.youtube.com/watch?v=R2QGZijERtw",
    },
    {
      name: "Maher Zain",
      description: "Mawlaya Salem wa Sale",
      audio: "https://www.youtube.com/watch?v=uqaKaUVV4v0",
    },
    {
      name: "Maher Zain",
      description: "Assalamualika ya Rasullallah",
      audio: "https://www.youtube.com/watch?v=7kzT-1vaolM",
    },
    {
      name: "Maher Zain",
      description: "Ya Nabi Salam Alika",
      audio: "https://www.youtube.com/watch?v=Vqfy4ScRXFQ",
    },
    {
      name: "Maher Zain",
      description: "Ramadhan ya habibi",
      audio: "https://www.youtube.com/watch?v=3G-t72JjRf0",
    },
    {
      name: "Maher Zain",
      description: "Rahmatun Lil'Alameen",
      audio: "https://www.youtube.com/watch?v=QlmzLvkGUFE",
    },
    {
      name: "Maher Zain",
      description: "Insha' Allah",
      audio: "https://www.youtube.com/watch?v=PACjNsQF0Z0",
    },
    {
      name: "Sami Yosuf",
      description: "Mustafa ya mustafa",
      audio: "https://www.youtube.com/watch?v=GjYfS77Dks0",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=400"
    },
    {
      name: "Abdullah Al-Muhdawi",
      description: "Ayat al-Fekr",
      audio: "https://www.youtube.com/watch?v=cExXAsI156c",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=400"
    },
    {
      name: "Muhammad Tarek",
      description: "Muhammad nabiuna",
      audio: "https://www.youtube.com/watch?v=e4sJ27_B36E",
      image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=400"
    },
    {
      name: "Mishary bin-Rashid",
      description: "Mustafa mustafa",
      audio: "https://www.youtube.com/watch?v=cM3yR170F4Y",
      image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=400"
    },
    {
      name: "Omar Ahmad",
      description: "Qamarun seidna Nabi",
      audio: "https://www.youtube.com/watch?v=i_f4Q-t4n8Q",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=400"
    }
  ];

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Musik Islami" />

      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-neutral-900 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/40 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Nasyid & Musik
          </h1>
          <p className="text-white/70 max-w-lg font-medium">
            Kumpulan lagu islami dan nasyid yang menyejukkan hati dari berbagai artis ternama.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {musicList.map((music, index) => (
          <EachMusic
            key={index}
            name={music.name}
            description={music.description}
            audio={music.audio}
            image={music.image}
          />
        ))}
      </div>
    </div>
  );
}

export default Music;
