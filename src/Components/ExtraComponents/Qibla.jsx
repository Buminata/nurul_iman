import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, ArrowLeft, RefreshCw, MapPin, Info, AlertTriangle } from "lucide-react";
import Nav from "../Navbar/Nav";

const toRadians = (deg) => deg * (Math.PI / 180);
const toDegrees = (rad) => rad * (180 / Math.PI);

const calculateQibla = (userLat, userLon, kaabaLat, kaabaLon) => {
  const userLatRad = toRadians(userLat);
  const userLonRad = toRadians(userLon);
  const kaabaLatRad = toRadians(kaabaLat);
  const kaabaLonRad = toRadians(kaabaLon);
  const deltaLon = kaabaLonRad - userLonRad;

  const x = Math.cos(kaabaLatRad) * Math.sin(deltaLon);
  const y = Math.cos(userLatRad) * Math.sin(kaabaLatRad) -
    Math.sin(userLatRad) * Math.cos(kaabaLatRad) * Math.cos(deltaLon);

  const qiblaAngle = toDegrees(Math.atan2(x, y));
  return (qiblaAngle + 360) % 360;
};

const Qibla = () => {
  const [compassHeading, setCompassHeading] = useState(0);
  const [qiblaHeading, setQiblaHeading] = useState(0);
  const [status, setStatus] = useState("Mencari lokasi...");
  const [error, setError] = useState("");
  const [permissionGranted, setPermissionGranted] = useState(false);

  const kaabaCoords = { lat: 21.4225, lon: 39.8262 };

  const initQibla = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const qiblaDirection = calculateQibla(latitude, longitude, kaabaCoords.lat, kaabaCoords.lon);
          setQiblaHeading(qiblaDirection);
          setStatus("Lokasi ditemukan. Putar ponsel Anda.");
          setPermissionGranted(true);

          if (window.DeviceOrientationEvent) {
            window.addEventListener("deviceorientation", (event) => {
              const compassDirection = event.alpha || 0;
              setCompassHeading((qiblaDirection - compassDirection + 360) % 360);
            });
          }
        },
        (err) => {
          setError("Gagal mendapatkan lokasi. Pastikan GPS aktif.");
          setStatus("Error Lokasi");
        }
      );
    } else {
      setError("Browser Anda tidak mendukung lokasi.");
    }
  };

  useEffect(() => {
    initQibla();
  }, []);

  return (
    <div className="min-h-screen theme-bg space-y-12 pb-20">
      <Nav pageName="Cari Kiblat" />

      <div className="container mx-auto px-6 max-w-4xl space-y-12">
        {/* Header Hero */}
        <div className="relative p-12 md:p-16 rounded-[3rem] overflow-hidden theme-card border group">
          <div className="absolute top-0 right-0 p-12 text-emerald-500/5 rotate-12">
            <Compass size={200} />
          </div>
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-500/20">
              <MapPin size={14} />
              Keberadaan Anda Penting
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              Arah <span className="text-emerald-500">Kiblat.</span>
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 font-medium text-lg max-w-lg">
              Tentukan arah Ka'bah secara akurat menggunakan koordinat real-time posisi Anda.
            </p>
          </div>
        </div>

        {/* Compass Content */}
        <div className="flex flex-col items-center justify-center space-y-12 py-12">
          <div className="relative">
            {/* Compass Base */}
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-full border-8 border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xl flex items-center justify-center relative">
              {/* Notches */}
              {[0, 90, 180, 270].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-1 h-4 bg-neutral-300 dark:bg-neutral-700"
                  style={{ transform: `rotate(${deg}deg) translateY(-170px)` }}
                />
              ))}

              {/* Qibla Indicator */}
              <motion.div
                animate={{ rotate: compassHeading }}
                transition={{ type: "spring", stiffness: 50, damping: 10 }}
                className="relative w-full h-full flex flex-col items-center"
              >
                <div className="mt-8 w-1.5 h-[140px] bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)] relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-emerald-500">
                    <div className="w-0 h-0 border-l-[12px] border-l-transparent border-right-[12px] border-r-transparent border-b-[20px] border-b-emerald-500" />
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white dark:bg-neutral-800 border-4 border-emerald-500 flex items-center justify-center shadow-xl">
                  <img src="https://cdn-icons-png.flaticon.com/512/2830/2830305.png" alt="Kaaba" className="w-8 h-8 opacity-80" />
                </div>
              </motion.div>
            </div>

            {/* Direction Labels */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 font-black text-xs text-neutral-400 uppercase tracking-widest">Utara</div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 font-black text-xs text-neutral-400 uppercase tracking-widest">Selatan</div>
          </div>

          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-4xl font-black tracking-tighter">{Math.round(compassHeading)}°</h3>
              <p className={`text-sm font-black uppercase tracking-[0.2em] ${error ? 'text-rose-500' : 'text-emerald-500'}`}>
                {status}
              </p>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              <RefreshCw size={16} />
              Kalibrasi Ulang
            </button>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-[2.5rem] theme-card border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Info size={24} />
            </div>
            <h4 className="text-xl font-black uppercase tracking-tight">Cara Menggunakan</h4>
            <p className="text-neutral-500 font-medium leading-relaxed">
              Pegang ponsel Anda secara horizontal (rata). Pastikan izin lokasi diberikan dan menjauhlah dari benda logam atau elektronik yang dapat mengganggu kompas.
            </p>
          </div>

          <div className="p-8 rounded-[2.5rem] theme-card border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <h4 className="text-xl font-black uppercase tracking-tight">Akurasi Perangkat</h4>
            <p className="text-neutral-500 font-medium leading-relaxed">
              Beberapa perangkat mungkin memerlukan kalibrasi manual dengan menggerakkan ponsel membentuk angka 8 di udara untuk mengaktifkan sensor magnetik.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Qibla;
