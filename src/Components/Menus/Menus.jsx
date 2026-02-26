import { NavLink } from "react-router-dom";
import { Home, Lightbulb, Music, Video, Image as ImageIcon } from "lucide-react";

function Menus() {
  const menusItems = [
    { objectId: 1, icon: Home, name: "Beranda", path: "/" },
    { objectId: 2, icon: Lightbulb, name: "Inspirasi", path: "/bytes" },
    { objectId: 3, icon: Music, name: "Musik", path: "/music" },
    { objectId: 4, icon: Video, name: "Video", path: "/videos" },
    { objectId: 5, icon: ImageIcon, name: "Foto", path: "/islamicImages" },
  ];

  return (
    <nav className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl px-2 pb-safe border-t border-neutral-200 dark:border-neutral-800">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {menusItems.map(({ objectId, icon: Icon, name, path }) => (
          <NavLink
            key={objectId}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 min-w-[64px] transition-all duration-300 ${isActive ? "text-emerald-500" : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${isActive ? "bg-emerald-500/10" : ""
                  }`}>
                  <Icon size={20} className={isActive ? "scale-110" : "scale-100"} />
                  {isActive && (
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-tight uppercase">
                  {name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Menus;
