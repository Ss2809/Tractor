import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import SmartImage from "../common/SmartImage";
import { useTheme, useMusic } from "../../context/useAppContexts";

function ModeCard({ mode, index = 0 }) {
  const { reducedMotion, customBackgrounds } = useTheme();
  const { activeContext, isPlaying } = useMusic();

  const isCurrentMode =
    activeContext?.categoryId === mode.categoryId &&
    activeContext?.modeId === mode.id;

  const customBg = customBackgrounds[`${mode.categoryId}/${mode.id}`];

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        to={`/${mode.categoryId}/${mode.id}`}
        className="group relative flex h-64 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d111c] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
        style={{
          boxShadow: isCurrentMode
            ? `0 0 32px ${mode.accentColor}40`
            : undefined,
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <SmartImage
            src={customBg || mode.backgroundImage}
            fallbackSrc="/truck-bg.jpg"
            alt={mode.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${mode.environmentTheme}`}
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/85 backdrop-blur-md"
            style={{ borderColor: `${mode.accentColor}55` }}
          >
            {mode.id === "tractor" && <Sparkles size={10} />}
            {mode.badge}
          </span>

          {isCurrentMode && isPlaying && (
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold text-slate-950"
              style={{ backgroundColor: mode.accentColor }}
            >
              Playing
            </span>
          )}
        </div>

        <div className="relative z-10">
          <p
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: mode.accentColor }}
          >
            {mode.displayTitle}
          </p>
          <h3 className="font-display mt-0.5 text-xl font-extrabold text-white">
            {mode.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs text-white/70">
            {mode.description}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {mode.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/75"
                >
                  {lang}
                </span>
              ))}
            </div>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-950 shadow-md transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: mode.accentColor }}
            >
              <Play size={14} fill="currentColor" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default ModeCard;
