import { useMemo } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { CATEGORY_MAP } from "../config/categories";
import { getModesByCategory } from "../config/modes";
import { getCuratedPlaylist } from "../config/playlists";
import { LANGUAGES } from "../config/themes";
import { useTheme, useMusic } from "../context/useAppContexts";
import ModeCard from "../components/cards/ModeCard";
import SmartImage from "../components/common/SmartImage";

function CategoryPage({ categoryId }) {
  const category = CATEGORY_MAP[categoryId];
  const { languageFilter, setLanguageFilter, reducedMotion } = useTheme();
  const { playTrackList } = useMusic();

  const modes = useMemo(() => {
    const all = getModesByCategory(categoryId);
    if (languageFilter === "all") return all;
    const filtered = all.filter((m) => m.languages.includes(languageFilter));
    return filtered.length > 0 ? filtered : all;
  }, [categoryId, languageFilter]);

  if (!category) {
    return <Navigate to="/" replace />;
  }

  const handlePlayZoneMix = () => {
    const combined = modes.flatMap((m) =>
      getCuratedPlaylist(categoryId, m.id)
    );
    if (combined.length > 0) {
      playTrackList(combined, 0, {
        categoryId,
        modeId: modes[0]?.id,
        label: category.name,
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-36 pt-6 sm:px-6 md:pb-28">
      {/* Category Header Banner */}
      <motion.section
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative mb-6 overflow-hidden rounded-2xl border border-white/10 p-5 sm:mb-8 sm:rounded-3xl sm:p-9"
      >
        <div className="absolute inset-0">
          <SmartImage
            src={category.heroImage}
            fallbackSrc={category.fallbackImage}
            alt={category.name}
            className="h-full w-full object-cover"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r ${category.gradientOverlay}`}
          />
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold backdrop-blur-md ${category.badgeClass}`}
            >
              {category.tagline}
            </span>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              {category.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handlePlayZoneMix}
            className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-3 text-xs font-extrabold shadow-xl transition hover:scale-105 md:self-auto ${category.buttonClass}`}
          >
            <Play size={15} fill="currentColor" />
            Play {category.shortName} Mix
          </button>
        </div>
      </motion.section>

      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
          {modes.length} Interactive Experiences
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguageFilter(lang.id)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                languageFilter === lang.id
                  ? "border-white bg-white text-slate-950"
                  : "border-white/10 bg-white/[0.04] text-white/70 hover:text-white"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Mode Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modes.map((mode, idx) => (
          <ModeCard key={mode.id} mode={mode} index={idx} />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
