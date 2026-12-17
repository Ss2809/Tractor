import {
  Disc3,
  Heart,
  Minimize2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useMusic, useTheme } from "../../context/useAppContexts";
import { CATEGORY_MAP } from "../../config/categories";
import { getMode } from "../../config/modes";
import SmartImage from "../common/SmartImage";

function formatTime(time) {
  if (!time || Number.isNaN(time) || !Number.isFinite(time) || time > 36000) {
    return "0:00";
  }
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

const PARTY_BARS = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  duration: `${0.45 + (i % 6) * 0.12}s`,
  delay: `${(i % 7) * 0.08}s`,
}));

function FullScreenPlayer() {
  const { reducedMotion } = useTheme();
  const {
    activeContext,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffle,
    repeat,
    isFullScreen,
    setIsFullScreen,
    isPartyMode,
    setIsPartyMode,
    handlePlayPause,
    handleNext,
    handlePrevious,
    handleSeek,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    toggleFavourite,
    isFavourite,
  } = useMusic();

  if (!isFullScreen || !currentSong) return null;

  const category = CATEGORY_MAP[activeContext?.categoryId];
  const mode = getMode(activeContext?.categoryId, activeContext?.modeId);
  const accent = mode?.accentColor || category?.accentColor || "#a855f7";
  const secondary = mode?.secondaryColor || "#38bdf8";
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const liked = isFavourite(currentSong.id);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto bg-[#050711] text-white">
      {/* Background image + glow */}
      <div className="pointer-events-none fixed inset-0">
        <SmartImage
          src={mode?.backgroundImage || category?.heroImage || "/truck-bg.jpg"}
          fallbackSrc="/truck-bg.jpg"
          alt=""
          className="h-full w-full object-cover opacity-35 blur-sm"
        />
        <div
          className="absolute inset-0"
          style={{
            background: isPartyMode
              ? `radial-gradient(circle at 50% 28%, ${accent}45, #050711 72%)`
              : `linear-gradient(to bottom, rgba(5,7,17,0.7), rgba(5,7,17,0.96))`,
          }}
        />
        {isPartyMode && !reducedMotion && (
          <>
            <div
              className="bv-beam-sweep absolute left-[20%] top-0 h-full w-52 opacity-30 blur-3xl"
              style={{
                background: `linear-gradient(to bottom, ${accent}, transparent)`,
              }}
            />
            <div
              className="bv-beam-sweep absolute right-[20%] top-0 h-full w-52 opacity-30 blur-3xl"
              style={{
                animationDelay: "-4.5s",
                background: `linear-gradient(to bottom, ${secondary}, transparent)`,
              }}
            />
          </>
        )}
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between px-5 py-4 sm:px-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/50">
            {category?.name || "BEATVERSE"}
          </p>
          <p className="text-sm font-bold text-white">
            {mode?.name || activeContext?.label || "Now Playing"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPartyMode((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
              isPartyMode
                ? "border-purple-400/60 bg-purple-500/25 text-purple-200"
                : "border-white/15 bg-white/10 text-white/80 hover:bg-white/15"
            }`}
          >
            <Sparkles size={14} />
            {isPartyMode ? "Party Mode On" : "Party Mode"}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsFullScreen(false);
              setIsPartyMode(false);
            }}
            aria-label="Exit full screen"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
          >
            <Minimize2 size={16} />
          </button>
        </div>
      </div>

      {/* Center Artwork & Info */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-4 text-center">
        <div
          className="relative flex h-56 w-56 items-center justify-center rounded-3xl p-2 shadow-2xl sm:h-72 sm:w-72"
          style={{
            boxShadow: `0 25px 70px ${accent}40`,
            border: `1px solid ${accent}50`,
            background: "rgba(0,0,0,0.4)",
          }}
        >
          <SmartImage
            src={currentSong.thumbnail}
            fallbackSrc="/music-icon.png"
            alt={currentSong.title}
            className={`h-full w-full rounded-2xl object-cover ${
              isPartyMode && isPlaying && !reducedMotion
                ? "scale-[1.02] transition-transform"
                : ""
            }`}
          />
          {mode?.effectType === "vinyl-90s" && (
            <div className="absolute -right-5 -bottom-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/80 shadow-xl">
              <Disc3
                size={30}
                className={isPlaying && !reducedMotion ? "animate-spin text-rose-300" : "text-rose-300"}
              />
            </div>
          )}
        </div>

        <h2 className="font-display mt-6 line-clamp-2 text-2xl font-extrabold text-white sm:text-3xl">
          {currentSong.title}
        </h2>
        <p className="mt-1.5 text-sm text-white/65">{currentSong.channel}</p>

        {/* Decorative Equalizer in Party Mode */}
        {isPartyMode && (
          <div className="mt-6 w-full max-w-md">
            <div className="flex h-14 items-end gap-1">
              {PARTY_BARS.map((bar) => (
                <span
                  key={bar.id}
                  className={`flex-1 rounded-t-sm ${
                    isPlaying && !reducedMotion ? "bv-eq-bar" : "h-2 opacity-40"
                  }`}
                  style={{
                    height: isPlaying && !reducedMotion ? "100%" : "18%",
                    animationDuration: bar.duration,
                    animationDelay: bar.delay,
                    background: `linear-gradient(to top, ${accent}, ${secondary})`,
                  }}
                />
              ))}
            </div>
            <p className="mt-1.5 text-[10px] uppercase tracking-widest text-white/40">
              Decorative Stage Visualizer
            </p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 mx-auto w-full max-w-xl px-6 pb-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="w-10 text-right text-xs tabular-nums text-white/55">
            {formatTime(currentTime)}
          </span>
          <div className="relative h-2 flex-1 rounded-full bg-white/15">
            <div
              className="h-full rounded-full"
              style={{ width: `${progress}%`, backgroundColor: accent }}
            />
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Seek track"
              className="absolute -top-2 left-0 h-6 w-full cursor-pointer opacity-0"
            />
          </div>
          <span className="w-10 text-xs tabular-nums text-white/55">
            {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => toggleFavourite(currentSong)}
            aria-label="Favourite"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
              liked ? "bg-rose-500/20 text-rose-400" : "text-white/60 hover:bg-white/10"
            }`}
          >
            <Heart size={20} fill={liked ? "currentColor" : "none"} />
          </button>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={toggleShuffle}
              aria-label="Shuffle"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                shuffle ? "bg-white/15 text-white" : "text-white/50 hover:bg-white/10"
              }`}
              style={shuffle ? { color: accent } : undefined}
            >
              <Shuffle size={18} />
            </button>

            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <SkipBack size={20} fill="currentColor" />
            </button>

            <button
              type="button"
              onClick={handlePlayPause}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-slate-950 shadow-2xl transition hover:scale-105"
            >
              {isPlaying ? (
                <Pause size={24} fill="currentColor" />
              ) : (
                <Play size={24} fill="currentColor" className="ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNext(false)}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <SkipForward size={20} fill="currentColor" />
            </button>

            <button
              type="button"
              onClick={cycleRepeat}
              aria-label="Repeat"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                repeat !== "off" ? "bg-white/15 text-white" : "text-white/50 hover:bg-white/10"
              }`}
              style={repeat !== "off" ? { color: accent } : undefined}
            >
              {repeat === "one" ? <Repeat1 size={18} /> : <Repeat size={18} />}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label="Mute"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/60 hover:bg-white/10"
            >
              {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="hidden h-1 w-20 cursor-pointer accent-white sm:block"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default FullScreenPlayer;
