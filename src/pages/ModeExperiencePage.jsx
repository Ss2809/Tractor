import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Home,
  ListMusic,
  Maximize2,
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
  Waves,
} from "lucide-react";
import { CATEGORY_MAP } from "../config/categories";
import { getMode, getModesByCategory } from "../config/modes";
import { useMusic, useTheme } from "../context/useAppContexts";
import useBackgroundSlider from "../hooks/useBackgroundSlider";
import {
  stopAllAmbientSounds,
  toggleAmbientSound,
} from "../utils/soundEffects";
import HornButton from "../components/HornButton";
import Playlist from "../components/Playlist";
import ModeVisualEffects from "../components/animations/ModeVisualEffects";
import SmartImage from "../components/common/SmartImage";

function formatTime(time) {
  if (!time || Number.isNaN(time) || !Number.isFinite(time) || time > 36000) {
    return "0:00";
  }
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function ModeExperienceView({ categoryId, modeId }) {
  const category = CATEGORY_MAP[categoryId];
  const mode = getMode(categoryId, modeId);
  const siblingModes = getModesByCategory(categoryId);

  const { customBackgrounds, reducedMotion } = useTheme();
  const {
    queue,
    currentIndex,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffle,
    repeat,
    playbackNotice,
    setPlaybackNotice,
    enterModeAndPlay,
    handlePlayPause,
    handleNext,
    handlePrevious,
    handleSeek,
    selectSongAtIndex,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    toggleFavourite,
    isFavourite,
    setIsFullScreen,
    setIsPartyMode,
  } = useMusic();

  // Preserved original Tractor background slider hook
  const { backgroundImage: tractorSliderBg, handleNextClick } =
    useBackgroundSlider();

  const [showPlaylist, setShowPlaylist] = useState(false);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [currentTimeClock, setCurrentTimeClock] = useState(() => new Date());
  const [ambientActive, setAmbientActive] = useState(false);

  // Enter mode and automatically load + start its playlist
  useEffect(() => {
    if (!mode) return;
    enterModeAndPlay(categoryId, modeId);
  }, [categoryId, modeId, mode, enterModeAndPlay]);

  // Rotating captions every 15s (preserving original Tractor captions)
  useEffect(() => {
    if (!mode?.captions?.length) return;
    const interval = setInterval(() => {
      setCaptionIndex((prev) => (prev + 1) % mode.captions.length);
    }, 15000);
    return () => clearInterval(interval);
  }, [mode]);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTimeClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Stop ambient audio on unmount
  useEffect(() => {
    return () => {
      stopAllAmbientSounds();
    };
  }, []);

  if (!category || !mode) {
    return <Navigate to="/" replace />;
  }

  const customBg = customBackgrounds[`${categoryId}/${modeId}`];
  const activeBg =
    customBg ||
    (mode.effectType === "tractor-slider"
      ? tractorSliderBg
      : mode.backgroundImage);

  const isTractor = categoryId === "vehicle" && modeId === "tractor";
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const liked = currentSong ? isFavourite(currentSong.id) : false;

  const handleToggleAmbient = () => {
    if (!mode.ambientEffect) return;
    setAmbientActive(toggleAmbientSound(mode.ambientEffect.id));
  };

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-black text-white">
      {/* =========================
          FULL-SCREEN BACKGROUND (Clean Screenshot Aesthetic)
      ========================= */}
      <div className="fixed inset-0 z-0">
        <SmartImage
          src={activeBg}
          fallbackSrc="/truck-bg.jpg"
          alt={mode.name}
          className="h-full w-full object-cover object-center transition-opacity duration-700"
        />

        {/* Top & bottom cinematic shading matching original Tractor UI */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/75" />
        <div
          className="absolute inset-x-0 bottom-0 h-[45%]"
          style={{
            background: isTractor
              ? "linear-gradient(to top, rgba(0,0,0,0.75), rgba(69,10,10,0.22), transparent)"
              : `linear-gradient(to top, rgba(0,0,0,0.82), ${mode.accentColor}20, transparent)`,
          }}
        />
      </div>

      {/* Mode atmospheric overlays (hearts, rain, stars, DJ beams, vinyl) */}
      <ModeVisualEffects mode={mode} />

      {/* =========================
          TOP BAR (Clock Left • Glowing Status Pill Center • Controls Right)
      ========================= */}
      <div className="fixed left-0 right-0 top-4 z-50 flex items-center justify-between px-4 sm:top-6 sm:px-10">
        {/* Left: Back + Live Clock */}
        <div className="flex items-center gap-3">
          <Link
            to={category.route}
            title={`Back to ${category.name}`}
            aria-label={`Back to ${category.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white/80 backdrop-blur-md transition hover:bg-white/15 hover:text-white"
          >
            <ArrowLeft size={14} />
          </Link>
          <span className="text-xs font-semibold tracking-wide text-white/85 drop-shadow-lg sm:text-sm">
            {currentTimeClock
              .toLocaleTimeString("en-IN", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })
              .toLowerCase()}
          </span>
        </div>

        {/* Center: Glowing Dot + Status Pill */}
        <div className="flex max-w-[46vw] items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 backdrop-blur-md sm:px-4 sm:py-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{
              backgroundColor: isTractor ? "#34d399" : mode.accentColor,
              boxShadow: `0 0 10px ${isTractor ? "rgba(52,211,153,0.85)" : mode.accentColor}`,
            }}
          />
          <span className="truncate text-[11px] font-medium tracking-wide text-white/85 sm:text-xs">
            {isTractor ? "शेताच्या वाटेवर" : `${category.shortName} • ${mode.name}`}
          </span>
        </div>

        {/* Right: Home + Party/YouTube Buttons */}
        <div className="flex items-center gap-2">
          {categoryId === "dj" && (
            <button
              type="button"
              onClick={() => {
                setIsPartyMode(true);
                setIsFullScreen(true);
              }}
              title="Full-Screen Party Mode"
              aria-label="Party Mode"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-400/35 bg-purple-500/20 text-purple-200 backdrop-blur-md transition hover:scale-105 sm:h-9 sm:w-9"
            >
              <Sparkles size={14} />
            </button>
          )}

          {mode.youtubeUrl && (
            <button
              type="button"
              onClick={() =>
                window.location.assign(mode.youtubeUrl)
              }
              title="Open YouTube Playlist"
              aria-label="Open YouTube Playlist"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 backdrop-blur-md transition hover:scale-110 hover:bg-red-500/25 hover:text-red-300 sm:h-9 sm:w-9"
            >
              <span className="text-[11px] font-bold">▶</span>
            </button>
          )}

          <Link
            to="/"
            title="All 4 Categories (Home)"
            aria-label="Home"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white/80 backdrop-blur-md transition hover:bg-white/15 hover:text-white sm:h-9 sm:w-9"
          >
            <Home size={14} />
          </Link>
        </div>
      </div>

      {/* Quick Subcategory Switcher Pills on top-center below header (subtle & collapsible) */}
      <div className="fixed left-1/2 top-16 z-30 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1.5 overflow-x-auto py-1 sm:top-[72px]">
        {siblingModes.map((m) => {
          const active = m.id === mode.id;
          return (
            <Link
              key={m.id}
              to={`/${categoryId}/${m.id}`}
              className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md transition ${
                active
                  ? "border-white/50 bg-white/20 text-white"
                  : "border-white/10 bg-black/25 text-white/55 hover:text-white"
              }`}
            >
              {m.name}
            </Link>
          );
        })}
      </div>

      {/* =========================
          CENTER HERO TITLE (ट्रॅक्टर वाला / Mode Display Title)
      ========================= */}
      <section className="pointer-events-none fixed left-0 right-0 top-[16%] z-20 flex justify-center px-4 sm:top-[15%]">
        <div className="text-center">
          <h1 className="font-display text-[clamp(34px,6.5vw,88px)] font-bold leading-none tracking-tight text-white drop-shadow-[0_6px_25px_rgba(0,0,0,0.65)]">
            {mode.displayTitle}
          </h1>

          <div
            className="mx-auto mt-4 h-[2px] w-24 rounded-full sm:mt-5"
            style={{
              background: isTractor
                ? "linear-gradient(to right, transparent, #f87171, transparent)"
                : `linear-gradient(to right, transparent, ${mode.accentColor}, transparent)`,
              boxShadow: isTractor
                ? "0 0 14px rgba(248,113,113,0.55)"
                : `0 0 14px ${mode.accentColor}90`,
            }}
          />
        </div>
      </section>

      {/* =========================
          FLOATING LEFT ACTION PILL (Horn Button / Mode SFX / Ambient)
      ========================= */}
      {mode.soundEffect && (
        <div className="fixed bottom-[154px] left-1/2 z-40 -translate-x-1/2 md:bottom-auto md:left-8 md:top-[45%] md:translate-x-0">
          <HornButton
            soundConfig={mode.soundEffect}
            accentColor={isTractor ? "#ffffff" : mode.accentColor}
          />
        </div>
      )}

      {!mode.soundEffect && mode.ambientEffect && (
        <div className="fixed bottom-[154px] left-1/2 z-40 -translate-x-1/2 md:bottom-auto md:left-8 md:top-[45%] md:translate-x-0">
          <button
            type="button"
            onClick={handleToggleAmbient}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold backdrop-blur-xl transition hover:scale-105 ${
              ambientActive
                ? "border-sky-400/50 bg-sky-500/25 text-white"
                : "border-white/20 bg-white/10 text-white/90 hover:bg-white/15"
            }`}
          >
            {ambientActive ? <Waves size={15} /> : <Volume2 size={15} />}
            {ambientActive ? `${mode.ambientEffect.label} On` : mode.ambientEffect.label}
          </button>
        </div>
      )}

      {/* Playback Notice Pill (only if YouTube unavailable / sleeping) */}
      {playbackNotice && (
        <div className="fixed bottom-[218px] left-1/2 z-50 -translate-x-1/2 md:bottom-[195px]">
          <button
            type="button"
            onClick={() => setPlaybackNotice(null)}
            className="max-w-[90vw] truncate rounded-full border border-white/15 bg-black/75 px-4 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-xl"
          >
            {playbackNotice}
          </button>
        </div>
      )}

      {/* =========================
          ROTATING CAPTION ABOVE CAPSULE PLAYER
      ========================= */}
      {mode.captions?.length > 0 && (
        <div className="pointer-events-none fixed bottom-[106px] left-1/2 z-30 w-full max-w-[92vw] -translate-x-1/2 text-center md:bottom-[138px]">
          <p
            key={captionIndex}
            className="truncate text-sm font-extrabold tracking-wide text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)] transition-all duration-500 sm:text-base"
          >
            {mode.captions[captionIndex % mode.captions.length]}
          </p>
        </div>
      )}

      {/* =========================
          FLOATING GLASSMORPHISM CAPSULE PLAYER
      ========================= */}
      {currentSong && (
        <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-3 md:bottom-12">
          <div className="w-[520px] max-w-[calc(100vw-20px)]">
            <div className="flex h-[68px] items-center gap-2.5 rounded-full border border-white/15 bg-black/45 px-2.5 shadow-[0_12px_35px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              {/* Spinning Circular Thumbnail */}
              <button
                type="button"
                onClick={() => setIsFullScreen(true)}
                title="Expand Full-Screen Player"
                className="shrink-0"
              >
                <SmartImage
                  src={currentSong.thumbnail}
                  fallbackSrc="/music-icon.png"
                  alt={currentSong.title}
                  className={`h-12 w-12 rounded-full object-cover ring-1 ring-white/20 transition-all duration-300 ${
                    isPlaying && !reducedMotion
                      ? "animate-spin [animation-duration:8s]"
                      : ""
                  }`}
                />
              </button>

              {/* Song Info + Progress */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-xs font-bold leading-tight text-white">
                  {currentSong.title}
                </h3>
                <p className="mt-[2px] truncate text-[10px] text-white/55">
                  {currentSong.channel}
                </p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="w-7 text-[9px] tabular-nums text-white/55">
                    {formatTime(currentTime)}
                  </span>
                  <div className="relative h-[3px] flex-1">
                    <div className="absolute inset-0 rounded-full bg-white/20" />
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-white"
                      style={{ width: `${progress}%` }}
                    />
                    <input
                      type="range"
                      min="0"
                      max={duration || 100}
                      value={currentTime}
                      onChange={(e) => handleSeek(Number(e.target.value))}
                      aria-label="Seek song"
                      className="absolute -top-[7px] left-0 h-4 w-full cursor-pointer opacity-0"
                    />
                  </div>
                  <span className="w-7 text-right text-[9px] tabular-nums text-white/55">
                    {formatTime(duration)}
                  </span>
                </div>
              </div>

              {/* Capsule Controls */}
              <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
                <button
                  type="button"
                  onClick={toggleShuffle}
                  aria-label="Shuffle"
                  title="Shuffle"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                    shuffle
                      ? "bg-white/15 text-white"
                      : "text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Shuffle size={12} />
                </button>

                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous song"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
                >
                  <SkipBack size={13} fill="currentColor" />
                </button>

                <button
                  type="button"
                  onClick={handlePlayPause}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause size={16} fill="currentColor" />
                  ) : (
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (isTractor) handleNextClick();
                    handleNext(false);
                  }}
                  aria-label="Next song"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
                >
                  <SkipForward size={13} fill="currentColor" />
                </button>

                <button
                  type="button"
                  onClick={cycleRepeat}
                  aria-label="Repeat"
                  title={`Repeat: ${repeat}`}
                  className={`hidden h-7 w-7 items-center justify-center rounded-full transition sm:flex ${
                    repeat !== "off"
                      ? "bg-white/15 text-white"
                      : "text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {repeat === "one" ? <Repeat1 size={12} /> : <Repeat size={12} />}
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavourite(currentSong)}
                  aria-label="Like song"
                  className={`hidden h-7 w-7 items-center justify-center rounded-full transition sm:flex ${
                    liked
                      ? "text-rose-400"
                      : "text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Heart size={12} fill={liked ? "currentColor" : "none"} />
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label="Mute"
                  className="hidden h-7 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white sm:flex"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX size={12} />
                  ) : (
                    <Volume2 size={12} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullScreen(true)}
                  aria-label="Full screen player"
                  className="hidden h-7 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white sm:flex"
                >
                  <Maximize2 size={11} />
                </button>

                <button
                  type="button"
                  onClick={() => setShowPlaylist((prev) => !prev)}
                  aria-label="Toggle playlist"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                    showPlaylist
                      ? "bg-white/20 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <ListMusic size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================
          POP-UP GLASSMORPHISM PLAYLIST DRAWER
      ========================= */}
      {showPlaylist && (
        <div className="fixed bottom-[108px] right-3 z-50 sm:right-6 md:bottom-[132px]">
          <Playlist
            songs={queue}
            currentIndex={currentIndex}
            onSelect={(idx) => {
              selectSongAtIndex(idx);
              setShowPlaylist(false);
            }}
            onClose={() => setShowPlaylist(false)}
          />
        </div>
      )}
    </main>
  );
}

function ModeExperiencePage({ categoryId: propCategoryId }) {
  const params = useParams();
  const categoryId = propCategoryId || params.categoryId;
  const modeId = params.modeId;
  return (
    <ModeExperienceView
      key={`${categoryId}/${modeId}`}
      categoryId={categoryId}
      modeId={modeId}
    />
  );
}

export default ModeExperiencePage;
