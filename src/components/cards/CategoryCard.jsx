import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SmartImage from "../common/SmartImage";
import { useTheme } from "../../context/useAppContexts";

function CategoryCard({ category, index }) {
  const { reducedMotion } = useTheme();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <Link
        to={category.route}
        className={`group relative flex min-h-[155px] sm:min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d111c] p-4 sm:p-5 transition-all duration-500 ${category.borderClass} ${category.glowClass}`}
      >
        {/* Background Image with smooth hover zoom */}
        <div className="absolute inset-0 overflow-hidden">
          <SmartImage
            src={category.heroImage}
            fallbackSrc={category.fallbackImage}
            alt={category.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-br ${category.gradientOverlay} transition-opacity duration-500`}
          />
        </div>

        {/* Subtle glowing accent bar */}
        <div
          className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, transparent, ${category.accentColor}, transparent)`,
          }}
        />

        {/* Top row */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide backdrop-blur-md ${category.badgeClass}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: category.accentColor }}
            />
            {category.tagline}
          </span>
          <span className="rounded-full border border-white/15 bg-black/35 px-2 py-0.5 text-[10px] font-semibold text-white/75 backdrop-blur-md">
            {category.modeCount} Worlds
          </span>
        </div>

        {/* Bottom info */}
        <div className="relative z-10 mt-4">
          <h2 className="font-display text-lg font-extrabold tracking-tight text-white sm:text-2xl">
            {category.name}
          </h2>
          <p className="mt-1 line-clamp-2 max-w-md text-[11px] leading-relaxed text-white/75 sm:text-xs">
            {category.description}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="hidden flex-wrap gap-1 sm:flex">
              {category.highlights.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[9px] font-medium text-white/75 backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <span
              className={`ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold shadow-lg transition-transform duration-300 group-hover:translate-x-1 ${category.buttonClass}`}
            >
              Explore
              <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default CategoryCard;
