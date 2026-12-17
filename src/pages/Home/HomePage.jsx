import { motion } from "framer-motion";
import { CATEGORIES } from "../../config/categories";
import { useMusic, useTheme } from "../../context/useAppContexts";
import CategoryCard from "../../components/cards/CategoryCard";

function HomePage() {
  const { reducedMotion } = useTheme();
  const { hasStarted } = useMusic();

  return (
    <div
      className={`mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-5xl flex-col justify-center px-3.5 pt-3 sm:px-6 sm:pt-4 ${
        hasStarted ? "pb-36 md:pb-24" : "pb-20 md:pb-8"
      }`}
    >
      {/* Compact Header */}
      <motion.section
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-4 text-center sm:mb-5"
      >
        <h1 className="font-display text-xl font-extrabold tracking-wide text-white sm:text-2xl">
          BEATVERSE
        </h1>
        <p className="mt-0.5 text-[11px] text-white/60 sm:text-xs">
          Different Moods. Different Worlds. One Destination.
        </p>
      </motion.section>

      {/* Only the 4 Main Categories in a clean compact 2x2 Grid */}
      <section aria-label="Main Music Zones">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          {CATEGORIES.map((category, idx) => (
            <CategoryCard key={category.id} category={category} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
