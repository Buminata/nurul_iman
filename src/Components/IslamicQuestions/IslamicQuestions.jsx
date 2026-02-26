import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle, HelpCircle, BookOpen, Heart } from "lucide-react";
import Nav from "../Navbar/Nav";

const AccordionItem = ({ title, questions, isActive, onClick }) => {
  return (
    <div className="rounded-[2.5rem] theme-card border overflow-hidden transition-all duration-300">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-8 text-left hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl transition-colors ${isActive ? 'bg-emerald-500 text-white' : 'bg-neutral-100 dark:bg-neutral-800 text-emerald-500'}`}>
            <HelpCircle size={24} />
          </div>
          <h3 className="text-xl font-black tracking-tight">{title}</h3>
        </div>
        <ChevronDown
          size={24}
          className={`text-neutral-300 transition-transform duration-500 ${isActive ? 'rotate-180 text-emerald-500' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="p-8 pt-0 space-y-8 border-t border-neutral-100 dark:border-neutral-800">
              {questions.map((q, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <p className="text-lg font-black tracking-tight leading-snug">{q.question}</p>
                  </div>
                  <div className="pl-6 border-l-2 border-emerald-500/20">
                    <p className="text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed">
                      {q.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const IslamicQuestions = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      title: "Dasar-Dasar Aqidah",
      questions: [
        {
          question: "Apa itu Rukun Iman?",
          answer: "Rukun Iman ada enam: Iman kepada Allah, Malaikat-Nya, Kitab-kitab-Nya, Rasul-rasul-Nya, Hari Akhir, serta Qada dan Qadar."
        },
        {
          question: "Apa makna dari kalimat Syahadat?",
          answer: "Makna Syahadat adalah bersaksi bahwa tidak ada Tuhan yang berhak disembah selain Allah dan bersaksi bahwa Muhammad adalah utusan Allah."
        },
        {
          question: "Mengapa kita harus bertauhid?",
          answer: "Tauhid adalah inti ajaran Islam dan tujuan penciptaan manusia, yaitu hanya menyembah Allah semata tanpa menyekutukan-Nya."
        },
        {
          question: "Apa itu Ihsan?",
          answer: "Ihsan adalah engkau menyembah Allah seolah-olah engkau melihat-Nya, dan jika engkau tidak melihat-Nya, maka sesungguhnya Dia melihatmu."
        }
      ]
    },
    {
      title: "Ibadah Praktis (Fikih)",
      questions: [
        {
          question: "Apa saja syarat sah Shalat?",
          answer: "Syarat sah shalat meliputi: Beragama Islam, berakal sehat, baligh, masuk waktu shalat, suci dari hadats besar dan kecil, suci badan/pakaian/tempat, menutup aurat, dan menghadap Kiblat."
        },
        {
          question: "Bagaimana tata cara Wudhu yang benar?",
          answer: "Niat, membasuh wajah, membasuh tangan hingga siku, mengusap sebagian kepala, dan membasuh kaki hingga mata kaki, dilakukan secara tertib."
        },
        {
          question: "Apa saja pembatal puasa?",
          answer: "Makan dan minum dengan sengaja, memasukkan sesuatu ke lubang tubuh dengan sengaja, muntah dengan sengaja, haid/nifas, dan murtad."
        },
        {
          question: "Siapa yang wajib membayar Zakat Fitrah?",
          answer: "Setiap Muslim yang memiliki kelebihan makanan untuk diri dan keluarganya pada malam dan siang hari Idul Fitri."
        }
      ]
    },
    {
      title: "Akhlak dan Adab",
      questions: [
        {
          question: "Bagaimana adab terhadap orang tua?",
          answer: "Berbakti kepada keduanya (Birrul Walidain), berkata sopan, mendoakan kebaikan bagi mereka, dan tidak berkata 'ah' kepada mereka."
        },
        {
          question: "Apa pentingnya kejujuran dalam Islam?",
          answer: "Kejujuran adalah pintu menuju kebaikan, dan kebaikan membawa ke surga. Rasulullah SAW dikenal sebagai Al-Amin (yang terpercaya)."
        },
        {
          question: "Bagaimana adab bertetangga yang baik?",
          answer: "Tidak menyakiti tetangga, berbagi makanan jika ada kelebihan, dan membantu saat mereka kesulitan."
        },
        {
          question: "Apa itu Ghibah dan Namimah?",
          answer: "Ghibah adalah membicarakan keburukan orang lain, sedangkan Namimah adalah mengadu domba. Keduanya dilarang keras dalam Islam."
        }
      ]
    }
  ];

  return (
    <div className="space-y-12 pb-20">
      <Nav pageName="Tanya Jawab Islam" />

      {/* Hero Header */}
      <div className="relative h-64 md:h-80 rounded-[3rem] overflow-hidden group bg-neutral-900">
        <div className="absolute inset-0 bg-emerald-600/20 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 via-black/20 to-black" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <div className="w-16 h-16 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-2">
            <MessageCircle size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Pusat Pengetahuan
          </h1>
          <p className="text-white/60 max-w-xl font-medium text-lg">
            Temukan jawaban atas pertanyaan seputar Aqidah, Fikih, dan Akhlak berdasarkan sumber terpercaya.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Helper Cards */}
        <div className="lg:col-span-1 space-y-6">
          {[
            { icon: BookOpen, title: "Belajar Fiqih", text: "Pelajari hukum-hukum ibadah harian." },
            { icon: Heart, title: "Akhlak Mulia", text: "Tingkatkan kualitas diri dengan adab Islami." }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-[2.5rem] theme-card border group hover:border-emerald-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon size={24} />
              </div>
              <h4 className="text-xl font-black mb-2 uppercase tracking-tight">{item.title}</h4>
              <p className="text-neutral-500 font-medium">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Main FAQ */}
        <div className="lg:col-span-2 space-y-6">
          {faqData.map((section, idx) => (
            <AccordionItem
              key={idx}
              title={section.title}
              questions={section.questions}
              isActive={activeIndex === idx}
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IslamicQuestions;
