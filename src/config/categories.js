export const CATEGORIES = [
  {
    id: "vehicle",
    name: "Vehicle Zone",
    shortName: "Vehicle",
    tagline: "Feel the Road",
    description:
      "From desi tractor beats and highway truck bass to midnight sports cars and mountain rides.",
    route: "/vehicle",
    accentColor: "#10b981",
    accentName: "Emerald Green",
    glowClass: "hover:shadow-[0_0_45px_rgba(16,185,129,0.28)]",
    borderClass: "hover:border-emerald-400/50",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    buttonClass: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
    gradientOverlay:
      "from-emerald-950/85 via-black/55 to-black/85",
    heroImage: "/images/vehicle-zone.jpg",
    fallbackImage: "/truck-bg.jpg",
    modeCount: 6,
    highlights: ["Tractor Wala", "Highway Truck", "Sports Car", "Mountain Bike"],
  },
  {
    id: "romantic",
    name: "Romantic Zone",
    shortName: "Romantic",
    tagline: "Feel the Love",
    description:
      "Velvet melodies, monsoon heartbreak, timeless 90s vinyl classics, and soulful Marathi love songs.",
    route: "/romantic",
    accentColor: "#f43f5e",
    accentName: "Rose Pink",
    glowClass: "hover:shadow-[0_0_45px_rgba(244,63,94,0.28)]",
    borderClass: "hover:border-rose-400/50",
    badgeClass: "bg-rose-500/15 text-rose-300 border-rose-400/30",
    buttonClass: "bg-rose-500 hover:bg-rose-400 text-white",
    gradientOverlay:
      "from-rose-950/85 via-fuchsia-950/45 to-black/85",
    heroImage: "/images/romantic-zone.jpg",
    fallbackImage: "/tractor-bg.jpg",
    modeCount: 6,
    highlights: ["Love Songs", "Heartbreak Rain", "90s Vinyl", "Marathi Love"],
  },
  {
    id: "dj",
    name: "DJ Zone",
    shortName: "DJ",
    tagline: "Feel the Bass",
    description:
      "High-voltage Marathi halgi drops, Bollywood club remixes, festival EDM, Punjabi bangers, and phonk.",
    route: "/dj",
    accentColor: "#a855f7",
    accentName: "Electric Purple",
    glowClass: "hover:shadow-[0_0_45px_rgba(168,85,247,0.3)]",
    borderClass: "hover:border-purple-400/50",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    buttonClass: "bg-purple-500 hover:bg-purple-400 text-white",
    gradientOverlay:
      "from-purple-950/85 via-indigo-950/50 to-black/85",
    heroImage: "/images/dj-zone.jpg",
    fallbackImage: "/truck-bg.jpg",
    modeCount: 6,
    highlights: ["Marathi DJ", "Bass Boosted", "EDM Lasers", "Party Mode"],
  },
  {
    id: "mood",
    name: "Mood Zone",
    shortName: "Mood",
    tagline: "Feel Yourself",
    description:
      "Cozy lo-fi rain, intense gym fuel, sunrise motivation, peaceful devotion, and deep focus sessions.",
    route: "/mood",
    accentColor: "#0ea5e9",
    accentName: "Ocean Blue",
    glowClass: "hover:shadow-[0_0_45px_rgba(14,165,233,0.28)]",
    borderClass: "hover:border-sky-400/50",
    badgeClass: "bg-sky-500/15 text-sky-300 border-sky-400/30",
    buttonClass: "bg-sky-500 hover:bg-sky-400 text-slate-950",
    gradientOverlay:
      "from-sky-950/85 via-slate-950/55 to-black/85",
    heroImage: "/images/mood-zone.jpg",
    fallbackImage: "/tractor-bg.jpg",
    modeCount: 6,
    highlights: ["Lo-Fi Rain", "Gym Fuel", "Devotional", "Study & Coding"],
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
);
