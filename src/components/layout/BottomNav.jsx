import { NavLink, useLocation } from "react-router-dom";
import { Compass, Heart, Home, Search, Settings } from "lucide-react";
import { CATEGORY_MAP } from "../../config/categories";
import { getMode } from "../../config/modes";

function BottomNav() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const category = segments[0] ? CATEGORY_MAP[segments[0]] : null;
  const mode =
    category && segments[1] ? getMode(category.id, segments[1]) : null;

  if (mode) return null;

  const linkClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold transition ${
      isActive ? "text-white" : "text-white/50 hover:text-white/85"
    }`;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#070911]/95 px-2 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 backdrop-blur-2xl md:hidden"
    >
      <div className="grid grid-cols-5">
        <NavLink to="/" end className={linkClass}>
          <Home size={16} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/vehicle" className={linkClass}>
          <Compass size={16} />
          <span>Zones</span>
        </NavLink>
        <NavLink to="/search" className={linkClass}>
          <Search size={16} />
          <span>Search</span>
        </NavLink>
        <NavLink to="/favourites" className={linkClass}>
          <Heart size={16} />
          <span>Liked</span>
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          <Settings size={16} />
          <span>Settings</span>
        </NavLink>
      </div>
    </nav>
  );
}

export default BottomNav;
