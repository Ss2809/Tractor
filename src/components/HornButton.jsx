import { Volume2 } from "lucide-react";
import { playModeSoundEffect } from "../utils/soundEffects";

function HornButton({
  soundConfig = {
    id: "tractor-horn",
    label: "हॉर्न ओके प्लीज",
    sublabel: "Horn ok pleaseeeee",
    type: "mp3",
    src: "/tractor-horn.mp3",
  },
  accentColor = "#10b981",
  className = "",
}) {
  const playHorn = () => {
    playModeSoundEffect(soundConfig);
  };

  return (
    <button
      type="button"
      onClick={playHorn}
      className={`inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 p-1.5 pr-4 text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white/15 active:scale-95 ${className}`}
      style={{
        boxShadow: `0 8px 30px ${accentColor}26`,
      }}
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/15"
        style={{ color: accentColor }}
      >
        <Volume2 size={18} strokeWidth={2.2} />
      </span>

      <div className="min-w-0 text-left">
        <p className="truncate text-xs font-extrabold leading-tight text-white">
          {soundConfig.label}
        </p>
        <p className="truncate text-[10px] font-medium leading-tight text-white/60">
          {soundConfig.sublabel}
        </p>
      </div>
    </button>
  );
}

export default HornButton;
