import { NavLink } from "react-router-dom";
import {
  Home,
  Lightbulb,
  Video,
  Image as ImageIcon,
  Music,
  MessageSquare,
  Settings,
  HelpCircle,
  BookOpen,
  Compass,
  Scroll,
  Heart,
  User,
  ShieldCheck,
  Moon,
  Smartphone,
  Info,
  LayoutDashboard
} from "lucide-react";
import "./Sidebar.css";

function SidebarItem({ icon: Icon, name, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 font-semibold"
          : "text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"
        }`
      }
    >
      <Icon size={20} className="shrink-0 transition-transform group-hover:scale-110" />
      <span className="text-sm truncate">{name}</span>
    </NavLink>
  );
}

function Sidebar() {
  return (
    <div className="flex flex-col h-full bg-white/50 dark:bg-neutral-900/50 backdrop-blur-xl border-r border-neutral-200 dark:border-neutral-800 overflow-y-auto custom-scrollbar p-4 space-y-6 transition-colors duration-300">
      <div className="flex items-center gap-3 px-2 mb-2 lg:hidden">
        <img
          className="w-8 h-8 rounded-lg shadow-lg shadow-emerald-500/20"
          src="./nurul_iman_logo.png"
          alt="Nurul Iman logo"
        />
        <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">Nurul Iman</span>
      </div>

      <nav className="space-y-1">
        <p className="px-3 text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2">Utama</p>
        <SidebarItem icon={Home} name="Beranda" path="/" />
        <SidebarItem icon={Lightbulb} name="Inspirasi" path="/bytes" />
        <SidebarItem icon={ImageIcon} name="Foto Islami" path="/islamicImages" />
        <SidebarItem icon={Video} name="Video" path="/videos" />
        <SidebarItem icon={Music} name="Musik Islami" path="/music" />
        <SidebarItem icon={MessageSquare} name="Tanya Jawab" path="/islamicQuestions" />
        <SidebarItem icon={LayoutDashboard} name="Panel Data" path="/data-panel" />
      </nav>

      <nav className="space-y-1">
        <p className="px-3 text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2">Al-Quran & Ibadah</p>
        <SidebarItem icon={BookOpen} name="Al-Quran" path="/quranCategories" />
        <SidebarItem icon={User} name="Sahabat Nabi" path="/companions" />
        <SidebarItem icon={Scroll} name="Hadits" path="/hadiths" />
        <SidebarItem icon={Heart} name="Doa" path="/dua" />
        <SidebarItem icon={ShieldCheck} name="Ajaran Pokok" path="/coreTeachings" />
        <SidebarItem icon={Compass} name="Arah Kiblat" path="/qibla" />
        <SidebarItem icon={Info} name="Asmaul Husna" path="/allahNames" />
        <SidebarItem icon={Moon} name="Tasbih" path="/tasbeeh" />
      </nav>

      <nav className="space-y-1">
        <p className="px-3 text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2">Lainnya</p>
        <SidebarItem icon={Settings} name="Pengaturan" path="/settings" />
        <SidebarItem icon={HelpCircle} name="Pusat Bantuan" path="/helpCenter" />
      </nav>

      <div className="pt-4 mt-auto border-t border-neutral-800/50">
        <div className="bg-neutral-800/50 rounded-xl p-3">
          <p className="text-[10px] font-medium text-neutral-400 mb-2">Developed by</p>
          <div className="flex items-center gap-2">
            <img className="w-8 h-8 rounded-full border border-emerald-500/20" src="./buminata.jpg" alt="Buminata" />
            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">Buminata</span>
          </div>
        </div>
        <p className="mt-4 px-2 text-[10px] text-neutral-500 font-medium">Hak Cipta © 2024 Nurul Iman</p>
      </div>
    </div>
  );
}

export default Sidebar;
