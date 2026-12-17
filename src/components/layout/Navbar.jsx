import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronRight,
  Compass,
  Heart,
  History,
  Home,
  Menu,
  Moon,
  Search,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { CATEGORIES, CATEGORY_MAP } from "../../config/categories";
import { getMode } from "../../config/modes";
import { useMusic } from "../../context/useAppContexts";
import VoiceCommandButton from "../common/VoiceCommandButton";

function formatCountdown(seconds) {
  if (!seconds || seconds <= 0) return "";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function Navbar() {
  const location = useLocation();
  const { isPlaying, sleepSecondsRemaining } = useMusic();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const segments = location.pathname.split("/").filter(Boolean);
  const category = segments[0] ? CATEGORY_MAP[segments[0]] : null;
  const mode =
    category && segments[1] ? getMode(category.id, segments[1]) : null;

  // Mode view uses the clean full-screen floating top bar
  if (mode) {
    return null;
  }

  const breadcrumbs = [{ label: "Home", to: "/" }];
  if (category) {
    breadcrumbs.push({ label: category.name, to: category.route });
    if (mode) {
      breadcrumbs.push({ label: mode.name, to: `/${category.id}/${mode.id}` });
    }
  } else if (segments[0] === "search") {
    breadcrumbs.push({ label: "Search", to: "/search" });
  } else if (segments[0] === "favourites") {
    breadcrumbs.push({ label: "Favourites & History", to: "/favourites" });
  } else if (segments[0] === "settings") {
    breadcrumbs.push({ label: "Settings", to: "/settings" });
  }

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
      isActive
        ? "bg-white text-slate-950 shadow-sm"
        : "text-white/75 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#070911]/85 backdrop-blur-2xl">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-3 px-3 sm:h-13 sm:px-6">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-2 group"
        >
          <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 via-sky-500 to-purple-600 p-[1.5px] shadow-[0_0_14px_rgba(56,189,248,0.25)]">
            <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#070911]">
              <div className="flex h-3 items-end gap-[2px]">
                <span
                  className={`w-[2px] rounded-full bg-emerald-400 ${
                    isPlaying ? "h-3 animate-pulse" : "h-1.5"
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-sky-400 ${
                    isPlaying ? "h-2 animate-pulse" : "h-2.5"
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-purple-400 ${
                    isPlaying ? "h-3 animate-pulse" : "h-2"
                  }`}
                />
              </div>
            </div>
          </div>
          <div>
            <span className="font-display block text-sm font-extrabold tracking-wider text-white">
              BEATVERSE
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            <Home size={14} />
            Home
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
          <button
            type="button"
            onClick={() => setExploreOpen((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
              category
                ? "bg-white text-slate-950"
                : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Compass size={13} />
            Explore
          </button>

            {exploreOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-72 rounded-2xl border border-white/10 bg-[#0d111d]/95 p-2 shadow-2xl backdrop-blur-2xl">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={cat.route}
                      onClick={() => setExploreOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-white/[0.07]"
                    >
                      <div>
                        <p className="text-xs font-bold text-white">{cat.name}</p>
                        <p className="text-[11px] text-white/50">{cat.tagline}</p>
                      </div>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: cat.accentColor }}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/search" className={navLinkClass}>
            <Search size={14} />
            Search
          </NavLink>

          <NavLink to="/favourites" className={navLinkClass}>
            <Heart size={14} />
            Favourites
          </NavLink>

          <NavLink to="/favourites?tab=recent" className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/75 transition hover:bg-white/10 hover:text-white">
            <History size={13} />
            Recent
          </NavLink>

          <NavLink to="/settings" className={navLinkClass}>
            <Settings size={14} />
            Settings
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {sleepSecondsRemaining !== null && (
            <Link
              to="/settings"
              className="hidden items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-300 sm:flex"
            >
              <Moon size={12} />
              {formatCountdown(sleepSecondsRemaining)}
            </Link>
          )}

          <VoiceCommandButton />

          <Link
            to="/vehicle/tractor"
            className="hidden items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-500/25 lg:flex"
          >
            <Sparkles size={12} />
            Tractor Wala
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/80 md:hidden"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Breadcrumbs bar on nested pages */}
      {breadcrumbs.length > 1 && (
        <div className="border-t border-white/[0.06] bg-black/25">
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2 text-xs text-white/55 sm:px-6">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <div key={crumb.to} className="flex shrink-0 items-center gap-1.5">
                  {idx > 0 && <ChevronRight size={13} className="text-white/30" />}
                  {isLast ? (
                    <span className="font-semibold text-white">{crumb.label}</span>
                  ) : (
                    <Link
                      to={crumb.to}
                      className="transition hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0a0e1a]/95 px-4 py-4 backdrop-blur-2xl md:hidden">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/45">
            Zones
          </p>
          <div className="mb-4 grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={cat.route}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: cat.accentColor }}
                />
                <span className="truncate text-xs font-semibold text-white">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/favourites?tab=recent"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80"
            >
              <History size={13} />
              Recently Played
            </Link>
            <Link
              to="/vehicle/tractor"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs text-emerald-300"
            >
              <Sparkles size={13} />
              Tractor Wala Mode
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
