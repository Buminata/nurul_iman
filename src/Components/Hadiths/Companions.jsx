import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSearch, faUser, faStar, faShieldAlt, faBookOpen, faHistory } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import "./Hadiths.css";
import Nav from "../Navbar/Nav";

const SahabaDetail = ({ tittle, list1, list2, list3, text1, text2, text3, text4, text5, text6, image, closePage }) => {
  return (
    <motion.section
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[110] theme-bg border-none overflow-y-auto"
    >
      <div className="sticky top-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center gap-4">
        <button onClick={closePage} className="w-12 h-12 flex items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800 hover:bg-emerald-500 hover:text-white transition-all">
          <FontAwesomeIcon icon={faArrowLeft} className="text-xl" />
        </button>
        <h2 className="text-xl font-black tracking-tight truncate uppercase">{tittle}</h2>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="relative h-[300px] md:h-[550px] rounded-[3rem] overflow-hidden mb-12 shadow-2xl group">
          <img src={image} alt={tittle} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent flex items-bottom p-8 md:p-16">
            <div className="mt-auto">
              <span className="px-5 py-2 bg-emerald-500 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 inline-block shadow-xl shadow-emerald-500/20">
                Pilar Peradaban Islam
              </span>
              <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none mb-4 uppercase">{tittle}</h1>
              <p className="text-white/60 text-lg md:text-xl font-medium max-w-2xl">{text1}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div className="p-10 rounded-[3rem] theme-card border relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-emerald-500/10">
                <FontAwesomeIcon icon={faHistory} size="5x" />
              </div>
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                Kisah Perjuangan
              </h3>
              <div className="space-y-6 text-neutral-600 dark:text-neutral-400 font-medium text-lg leading-relaxed">
                <p>{text2}</p>
                <p>{text3}</p>
                <p>{text4}</p>
                <p>{text5}</p>
                <p>{text6}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-emerald-500/5 p-10 rounded-[3rem] border border-emerald-500/10 shadow-inner">
              <h3 className="text-xl font-black text-emerald-600 dark:text-emerald-400 mb-8 flex items-center gap-3 uppercase tracking-tight">
                <FontAwesomeIcon icon={faStar} className="text-sm" />
                Fakta Penting
              </h3>
              <ul className="space-y-8">
                {[list1, list2, list3].map((item, i) => (
                  <li key={i} className="flex gap-5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                      <FontAwesomeIcon icon={i === 0 ? faShieldAlt : i === 1 ? faBookOpen : faStar} />
                    </div>
                    <p className="text-sm font-bold text-neutral-600 dark:text-neutral-300 leading-relaxed uppercase tracking-tight">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const SahabaCard = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="group cursor-pointer rounded-[2.5rem] border theme-card overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
      >
        <div className="relative h-72 overflow-hidden">
          <img
            src={item.image}
            alt={item.tittle}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-bottom p-8">
            <div className="mt-auto">
              <span className="text-[10px] font-black tracking-[0.2em] text-emerald-400 mb-2 block uppercase">Kisah Teladan</span>
              <h3 className="text-3xl font-black text-white leading-tight uppercase tracking-tighter">{item.tittle}</h3>
            </div>
          </div>
        </div>
        <div className="p-8 flex-1 flex flex-col justify-between space-y-4">
          <p className="text-neutral-500 font-medium line-clamp-3 italic">"{item.text1}"</p>
          <div className="flex items-center gap-2 text-emerald-500 text-xs font-black uppercase tracking-widest pt-4 border-t border-neutral-100 dark:border-neutral-800">
            Lihat Selengkapnya
            <FontAwesomeIcon icon={faArrowLeft} className="rotate-180 text-[10px]" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <SahabaDetail
            {...item}
            closePage={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function Companions() {
  const [searchQuery, setSearchQuery] = useState("");

  const sahabaList = [
    {
      id: 0,
      tittle: "Abu Bakar Ash-Shiddiq",
      list1: "Gelar 'Ash-Shiddiq' karena membenarkan Isra Mi'raj.",
      list2: "Khalifah pertama Islam wafatnya Rasulullah SAW.",
      list3: "Menemani hijrah Nabi Muhammad SAW di Gua Tsur.",
      text1: "Abu Bakar (RA) adalah sahabat Nabi yang paling setia dan merupakan orang dewasa pertama yang memeluk Islam.",
      text2: "Beliau dikenal karena kemuliaan akhlaknya dan pengorbanan hartanya yang luar biasa untuk dakwah Islam.",
      text3: "Sebagai Khalifah, beliau berhasil menjaga stabilitas umat setelah masa kenabian berakhir.",
      text4: "Beliau memerdekakan banyak budak, termasuk Bilal bin Rabah, dari siksaan kaum kafir Quraisy.",
      text5: "Ketegasan beliau dalam memerangi nabi palsu dan kemurtadan menyelamatkan akidah umat.",
      text6: "Wafat pada tahun 634 M dan dimakamkan di samping makam Rasulullah SAW di Masjid Nabawi.",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000"
    },
    {
      id: 1,
      tittle: "Umar bin Al-Khattab",
      list1: "Pilar kekuatan umat Muslim yang sangat disegani.",
      list2: "Dikenal sebagai 'Al-Faruq' (Pembeda Benar & Batil).",
      list3: "Pendiri sistem administrasi & kalender Hijriah.",
      text1: "Umar bin Al-Khattab (RA) adalah sosok yang kuat dan tegas yang menjadi salah satu pilar kekuatan umat Muslim.",
      text2: "Sebelum masuk Islam, beliau adalah penentang keras, namun setelah mendapat hidayah, beliau menjadi pembela utama Islam.",
      text3: "Di masa kepemimpinannya, Baitul Maal didirikan dan sistem peradilan disempurnakan.",
      text4: "Beliau sangat peduli pada rakyat, sering berkeliling di malam hari untuk memastikan tak ada rakyat yang lapar.",
      text5: "Keberaniannya membuat musuh-musuh Islam gemetar, bahkan setan pun dikatakan menjauh darinya.",
      text6: "Wafat sebagai syahid pada 644 M dan dimakamkan di Masjid Nabawi.",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000"
    },
    {
      id: 2,
      tittle: "Utsman bin Affan",
      list1: "Gelar 'Dzun Nurain' (Pemilik Dua Cahaya).",
      list2: "Khalifah ketiga yang menstandarisasi Al-Quran.",
      list3: "Sangat dermawan, membeli sumur Raumah untuk umat.",
      text1: "Utsman bin Affan (RA) adalah pribadi yang sangat pemalu, lembut hati, namun luar biasa kaya dan dermawan.",
      text2: "Beliau menyumbangkan ribuan unta dan peralatan perang untuk ekspedisi militer umat Islam.",
      text3: "Jasa terbesarnya adalah mengkodifikasi Al-Quran ke dalam dialek Quraisy agar tak terjadi perselisihan bacaan.",
      text4: "Meskipun sangat kaya, beliau hidup sangat sederhana dan menghabiskan malam-malamnya dengan beribadah.",
      text5: "Kesabarannya diuji saat fitnah melanda di akhir masa kekhalifahannya.",
      text6: "Wafat sebagai syahid saat membaca Al-Quran pada 656 M.",
      image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000"
    },
    {
      id: 3,
      tittle: "Ali bin Abi Thalib",
      list1: "Sepupu sekaligus menantu Nabi (SAW).",
      list2: "Dikenal sebagai 'Babul Ilm' (Pintu Ilmu).",
      list3: "Pahlawan dalam hampir semua perang besar Islam.",
      text1: "Ali bin Abi Thalib (RA) adalah anak kecil pertama yang masuk Islam dan tumbuh besar dalam asuhan langsung Nabi.",
      text2: "Keberaniannya luar biasa; beliau menggantikan Nabi tidur di ranjang pada malam hijrah untuk mengelabui musuh.",
      text3: "Beliau adalah seorang orator ulung, filsuf, dan ahli hukum yang sangat dihormati.",
      text4: "Sebagai Khalifah keempat, beliau menghadapi masa-masa sulit dengan penuh hikmah dan ketegasan.",
      text5: "Kisah cintanya dengan Fatimah Az-Zahra menjadi teladan bagi pasangan Muslim di seluruh dunia.",
      text6: "Wafat pada 661 M dan dimakamkan di Najaf, Irak.",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000"
    },
    {
      id: 4,
      tittle: "Hamzah bin Abdul Muthalib",
      list1: "Paman Nabi yang dijuluki 'Singa Allah'.",
      list2: "Pemimpin para syuhada (Sayyidus Syuhada).",
      list3: "Pelindung terdepan dakwah di masa sulit.",
      text1: "Hamzah (RA) adalah paman sekaligus saudara sepersusuan Nabi Muhammad (SAW) yang sangat berani.",
      text2: "Beliau masuk Islam setelah melihat Nabi dihina, dan sejak saat itu menjadi pelindung terdepan dakwah.",
      text3: "Dalam Pertempuran Badr, beliau menunjukkan kepahlawanan yang luar biasa dengan menghancurkan barisan depan musuh.",
      text4: "Gugur sebagai syahid dalam Pertempuran Uhud karena serangan tombak dari belakang oleh Wahsyi.",
      text5: "Nabi sangat bersedih atas kepergiannya dan memberikan gelar kehormatan tertinggi kepadanya.",
      text6: "Warisannya adalah keberanian tanpa pamrih demi tegaknya agama Allah di muka bumi.",
      image: "https://images.unsplash.com/photo-1595261821422-79354eef588b?q=80&w=1000"
    },
    {
      id: 5,
      tittle: "Bilal bin Rabah",
      list1: "Muazin pertama dalam sejarah Islam.",
      list2: "Simbol keteguhan iman dan kesetaraan Islam.",
      list3: "Budak Habasyah yang dibebaskan Abu Bakar.",
      text1: "Bilal bin Rabah (RA) adalah sosok simbol keteguhan iman dan kesetaraan dalam Islam yang luar biasa.",
      text2: "Meskipun disiksa secara brutal, beliau tetap teguh mempertahankan keyakinannya 'Ahad! Ahad!'.",
      text3: "Suaranya yang merdu terpilih untuk memanggil umat manusia melakukan shalat setiap waktu.",
      text4: "Beliau selalu mendampingi Nabi dan menjadi bendahara umum umat Islam di Madinah.",
      text5: "Setelah wafatnya Nabi, Bilal tak sanggup lagi mengumandangkan azan karena kerinduan yang mendalam.",
      text6: "Wafat di Damaskus, meninggalkan warisan tentang kemenangan iman atas penindasan.",
      image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=1000"
    },
    {
      id: 6,
      tittle: "Khalid bin Walid",
      list1: "Pedang Allah yang Terhunus (Saifullah).",
      list2: "Jenderal yang tak pernah kalah 100+ perang.",
      list3: "Penakluk Bizantium dan Persia.",
      text1: "Khalid bin Walid (RA) adalah panglima perang terbesar dalam sejarah Islam yang sangat brilian.",
      text2: "Setelah masuk Islam, beliau mendedikasikan seluruh ilmu militernya untuk membela agama Allah.",
      text3: "Nabi memberinya gelar Saifullah setelah kehebatannya di Pertempuran Mut'ah yang luar biasa.",
      text4: "Beliau dikenal sangat rendah hati; tetap berjuang sebagai prajurit biasa setelah diberhentikan.",
      text5: "Keinginannya untuk gugur di medan perang tak terwujud karena beliau selalu memenangkan setiap perang.",
      text6: "Wafat pada 642 M dengan tubuh penuh luka bekas perjuangan membela tauhid.",
      image: "https://images.unsplash.com/photo-1518335016008-629fac36f1c7?q=80&w=1000"
    },
    {
      id: 7,
      tittle: "Salman Al-Farisi",
      list1: "Pencetus parit di Perang Khandaq.",
      list2: "Pencari kebenaran lintas agama.",
      list3: "Gubernur Al-Mada'in yang bersahaja.",
      text1: "Salman Al-Farisi (RA) adalah sahabat yang menempuh perjalanan jauh dari Persia demi mencari nabi akhir zaman.",
      text2: "Idenya menggali parit dalam Perang Khandaq menjadi penentu kemenangan umat Islam melawan sekutu Ahzab.",
      text3: "Beliau dianggap sebagai bagian dari Ahlul Bait karena kedekatan dan kemuliaan ilmunya.",
      text4: "Sebagai gubernur, beliau tetap hidup sangat sederhana dan mencari nafkah dengan menganyam keranjang.",
      text5: "Beliau dikenal karena keluasan ilmunya dan pemahamannya tentang kitab-kitab terdahulu.",
      text6: "Wafat di Mada'in, Irak, setelah kehidupan panjang yang penuh dengan pencarian cahaya Ilahi.",
      image: "https://images.unsplash.com/photo-1597935258735-e254c1839512?q=80&w=1000"
    },
    {
      id: 8,
      tittle: "Abdurrahman bin Auf",
      list1: "Salah satu dari 10 orang yang dijanjikan surga.",
      list2: "Konglomerat Muslim yang sangat dermawan.",
      list3: "Sangat ahli dalam berdagang dan bisnis.",
      text1: "Abdurrahman bin Auf (RA) adalah sahabat yang diberkahi kecerdasan finansial luar biasa untuk membela Islam.",
      text2: "Saat hijrah ke Madinah tanpa membawa harta, beliau mulai berdagang dan dalam waktu singkat menjadi sangat kaya.",
      text3: "Beliau menyumbangkan seluruh kafilah dagangnya yang berisi ratusan unta untuk kaum miskin di Madinah.",
      text4: "Ketakwaannya membuat beliau sangat takut akan hisab hartanya di akhirat kelak.",
      text5: "Beliau adalah sosok rendah hati yang selalu mendahulukan kepentingan umat di atas kepentingan pribadinya.",
      text6: "Wafat pada 652 M, meninggalkan warisan kedermawanan yang tak tertandingi dalam sejarah.",
      image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1000"
    },
    {
      id: 9,
      tittle: "Saad bin Abi Waqqas",
      list1: "Orang pertama yang melepaskan panah di jalan Allah.",
      list2: "Penakluk Persia dalam Perang Qadisiyah.",
      list3: "Doanya selalu dikabulkan oleh Allah SWT.",
      text1: "Saad bin Abi Waqqas (RA) adalah pemuda pemberani yang merupakan paman Nabi dari jalur ibu.",
      text2: "Beliau adalah penembak jitu yang kehebatannya diakui langsung oleh Rasulullah SAW dalam perang.",
      text3: "Jasa terbesarnya adalah memimpin pasukan Muslim menaklukkan kekaisaran Persia yang sangat besar.",
      text4: "Beliau membangun kota Kufah sebagai pusat pemerintahan dan militer Islam di wilayah Timur.",
      text5: "Meskipun berstatus panglima besar, beliau adalah sosok yang sangat takut dan tunduk kepada perintah Allah.",
      text6: "Wafat sebagai sahabat terakhir dari kalangan Muhajirin yang meninggal dunia.",
      image: "https://images.unsplash.com/photo-1537772331501-196d27453531?q=80&w=1000"
    },
    {
      id: 10,
      tittle: "Abu Ubaidah bin al-Jarrah",
      list1: "Kepercayaan Umat (Aminul Ummah).",
      list2: "Salah satu dari 10 yang dijanjikan surga.",
      list3: "Panglima utama penaklukan wilayah Syam.",
      text1: "Abu Ubaidah (RA) adalah sosok yang sangat dipercaya Nabi karena integritas dan kejujurannya yang sempurna.",
      text2: "Beliau dikenal karena kesabarannya yang luar biasa dan dedikasinya yang tak goyah untuk dakwah Islam.",
      text3: "Di masa Khalifah Umar, beliau memimpin penaklukan Baitul Maqdis dan wilayah Syam dari Bizantium.",
      text4: "Beliau menolak untuk meninggalkan pasukannya saat wabah menyerang demi kebersamaan.",
      text5: "Kematian beliau karena wabah dianggap sebagai kesyahidan yang mulia di sisi Allah SWT.",
      text6: "Wafat pada 639 M dan dihormati sebagai salah satu pilar utama kejayaan awal Islam.",
      image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=1000"
    },
    {
      id: 11,
      tittle: "Thalhah bin Ubaidillah",
      list1: "Burung Elang Hari Uhud.",
      list2: "Penyelamat Nabi dalam kritis perang Uhud.",
      list3: "Digelari 'Thalhah si Dermawan' oleh Nabi.",
      text1: "Thalhah (RA) adalah pahlawan Uhud yang menjadikan tubuhnya sebagai perisai hidup bagi Rasulullah SAW.",
      text2: "Beliau menderita puluhan luka tusukan dan tebasan demi melindungi Nabi dari serangan bertubi-tubi musuh.",
      text3: "Tangan beliau menjadi cacat permanen karena menepis pedang yang diarahkan kepada Nabi.",
      text4: "Selain pejuang hebat, beliau adalah pebisnis sukses yang membagikan hartanya bak air mengalir.",
      text5: "Nabi bersabda bahwa siapa yang ingin melihat syahid yang berjalan di bumi, lihatlah Thalhah.",
      text6: "Wafat sebagai syahid dalam Perang Jamal pada 656 M.",
      image: "https://images.unsplash.com/photo-1518335016008-629fac36f1c7?q=80&w=1000"
    }
  ];

  const filteredSahaba = sahabaList.filter(item =>
    item.tittle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen theme-bg pb-20">
      <Nav pageName="Kisah Sahabat Nabi" />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              Generasi <span className="text-emerald-500">Terbaik.</span>
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 font-medium text-lg max-w-2xl mx-auto">
              Menelusuri jejak perjuangan, keteguhan iman, dan kemuliaan akhlak para sahabat dalam membela dakwah Rasulullah SAW.
            </p>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <FontAwesomeIcon icon={faSearch} className="absolute left-8 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari nama sahabat..."
              className="w-full pl-16 pr-8 py-6 rounded-full border theme-card focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all shadow-2xl text-lg font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredSahaba.map((item) => (
              <SahabaCard key={item.id} item={item} />
            ))}
          </div>

          {filteredSahaba.length === 0 && (
            <div className="text-center py-32 space-y-6">
              <div className="w-24 h-24 bg-neutral-100 dark:bg-neutral-800 rounded-[2rem] flex items-center justify-center mx-auto text-neutral-300">
                <FontAwesomeIcon icon={faUser} size="3x" />
              </div>
              <p className="text-xl text-neutral-500 font-black uppercase tracking-widest">Sahabat tidak ditemukan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Companions;
