import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Heart,
  ListMusic,
  Maximize2,
  Moon,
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
import Playlist from "../Playlist";

function formatTime(time) {
  if (!time || Number.isNaN(time) || !Number.isFinite(time) || time > 36000) {
    return "0:00";
  }
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function GlobalPlayer() {
  const { reducedMotion } = useTheme();
  const location = useLocation();
  const {
    hasStarted,
    activeContext,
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
    isQueueOpen,
    setIsQueueOpen,
    isMinimized,
    setIsMinimized,
    setIsFullScreen,
    setIsPartyMode,
    sleepSecondsRemaining,
    startSleepTimer,
    cancelSleepTimer,
    playbackNotice,
    setPlaybackNotice,
    handlePlayPause,
    handleNext,
    handlePrevious,
    handleSeek,
    selectSongAtIndex,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    toggleFavourite,
    isFavourite,
  } = useMusic();

  const [sleepMenuOpen, setSleepMenuOpen] = useState(false);

  const segments = location.pathname.split("/").filter(Boolean);
  const isModeScreen = Boolean(
    segments[0] &&
      segments[1] &&
      CATEGORY_MAP[segments[0]] &&
      getMode(segments[0], segments[1])
  );

  // On Home/Zones, wait until user picks a world before showing the persistent player;
  // on Mode pages, the signature floating capsule player is rendered directly.
  if (!hasStarted || !currentSong || isModeScreen) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const liked = isFavourite(currentSong.id);
  const category = CATEGORY_MAP[activeContext?.categoryId];
  const accent = category?.accentColor || "#10b981";
  const modeUrl =
    activeContext?.categoryId && activeContext?.modeId
      ? `/${activeContext.categoryId}/${activeContext.modeId}`
      : "/";

  // Minimized floating pill
  if (isMinimized) {
    return (
      <div className="fixed bottom-[72px] right-4 z-50 md:bottom-5 md:right-6">
        <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0c111d]/95 p-1.5 pr-3 shadow-2xl backdrop-blur-2xl">
          <SmartImage
            src={currentSong.thumbnail}
            fallbackSrc="/music-icon.png"
            alt={currentSong.title}
            className={`h-10 w-10 rounded-full object-cover ${
              isPlaying && !reducedMotion ? "animate-spin [animation-duration:8s]" : ""
            }`}
          />
          <button
            type="button"
            onClick={handlePlayPause}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-950"
          >
            {isPlaying ? (
              <Pause size={14} fill="currentColor" />
            ) : (
              <Play size={14} fill="currentColor" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            aria-label="Expand player"
            className="flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-white"
          >
            <span className="max-w-[110px] truncate">{currentSong.title}</span>
            <ChevronUp size={15} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Playback Notice Toast */}
      {playbackNotice && (
        <div className="fixed bottom-[152px] left-1/2 z-50 -translate-x-1/2 md:bottom-24">
          <button
            type="button"
            onClick={() => setPlaybackNotice(null)}
            className="rounded-full border border-white/15 bg-[#0f1526]/95 px-4 py-1.5 text-xs font-medium text-white shadow-xl backdrop-blur-xl"
          >
            {playbackNotice}
          </button>
        </div>
      )}

      {/* Queue Drawer */}
      {isQueueOpen && (
        <div className="fixed bottom-[146px] right-3 z-50 md:bottom-24 md:right-6">
          <Playlist
            songs={queue}
            currentIndex={currentIndex}
            onSelect={(idx) => {
              selectSongAtIndex(idx);
            }}
            onClose={() => setIsQueueOpen(false)}
          />
        </div>
      )}

      {/* Persistent Bottom Global Player */}
      <div className="fixed bottom-[48px] left-0 right-0 z-40 border-t border-white/10 bg-[#080c17]/95 backdrop-blur-2xl md:bottom-0">
        {/* Top thin seek bar on mobile */}
        <div className="relative h-1 w-full bg-white/10 md:hidden">
          <div
            className="h-full transition-all"
            style={{ width: `${progress}%`, backgroundColor: accent }}
          />
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6">
          {/* Left: Track Info */}
          <div className="flex min-w-0 flex-1 items-center gap-3 md:max-w-[30%]">
            <button
              type="button"
              onClick={() => setIsFullScreen(true)}
              className="relative shrink-0 overflow-hidden rounded-xl"
              title="Open Full-Screen Player"
            >
              <SmartImage
                src={currentSong.thumbnail}
                fallbackSrc="/music-icon.png"
                alt={currentSong.title}
                className="h-11 w-11 object-cover sm:h-12 sm:w-12"
              />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <Link
                  to={modeUrl}
                  className="truncate text-xs font-bold text-white hover:underline sm:text-sm"
                >
                  {currentSong.title}
                </Link>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-white/50">
                <span className="truncate">{currentSong.channel}</span>
                {activeContext?.label && (
                  <span
                    className="hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold text-slate-950 sm:inline-block"
                    style={{ backgroundColor: accent }}
                  >
                    {activeContext.label}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleFavourite(currentSong)}
              aria-label={liked ? "Unlike song" : "Like song"}
              className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full transition sm:flex ${
                liked
                  ? "text-rose-400"
                  : "text-white/45 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Heart size={16} fill={liked ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Center: Controls & Seekbar */}
          <div className="flex flex-col items-center gap-1 md:flex-1 md:max-w-lg">
            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={toggleShuffle}
                aria-label="Toggle shuffle"
                title="Shuffle (S)"
                className={`hidden h-8 w-8 items-center justify-center rounded-full transition sm:flex ${
                  shuffle
                    ? "bg-white/15 text-white"
                    : "text-white/45 hover:bg-white/10 hover:text-white"
                }`}
                style={shuffle ? { color: accent } : undefined}
              >
                <Shuffle size={15} />
              </button>

              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous track"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <SkipBack size={16} fill="currentColor" />
              </button>

              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950 shadow-lg transition hover:scale-105 active:scale-95"
              >
                {isPlaying ? (
                  <Pause size={18} fill="currentColor" />
                ) : (
                  <Play size={18} fill="currentColor" className="ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleNext(false)}
                aria-label="Next track"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <SkipForward size={16} fill="currentColor" />
              </button>

              <button
                type="button"
                onClick={cycleRepeat}
                aria-label={`Repeat mode: ${repeat}`}
                title={`Repeat: ${repeat}`}
                className={`hidden h-8 w-8 items-center justify-center rounded-full transition sm:flex ${
                  repeat !== "off"
                    ? "bg-white/15 text-white"
                    : "text-white/45 hover:bg-white/10 hover:text-white"
                }`}
                style={repeat !== "off" ? { color: accent } : undefined}
              >
                {repeat === "one" ? <Repeat1 size={15} /> : <Repeat size={15} />}
              </button>
            </div>

            {/* Desktop Seekbar */}
            <div className="hidden w-full items-center gap-2 md:flex">
              <span className="w-9 text-right text-[11px] tabular-nums text-white/45">
                {formatTime(currentTime)}
              </span>
              <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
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
                  aria-label="Seek track position"
                  className="absolute -top-1.5 left-0 h-4 w-full cursor-pointer opacity-0"
                />
              </div>
              <span className="w-9 text-[11px] tabular-nums text-white/45">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: Volume, Queue, Sleep, Expand */}
          <div className="flex items-center justify-end gap-1 sm:gap-1.5 md:flex-1 md:max-w-[30%]">
            {/* Volume slider on desktop */}
            <div className="hidden items-center gap-1.5 lg:flex">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                title="Mute (M)"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/65 hover:bg-white/10 hover:text-white"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX size={16} />
                ) : (
                  <Volume2 size={16} />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume"
                className="h-1 w-20 cursor-pointer accent-white"
              />
            </div>

            {/* Sleep Timer */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setSleepMenuOpen((p) => !p)}
                aria-label="Sleep timer"
                title="Sleep Timer"
                className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                  sleepSecondsRemaining !== null
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Moon size={15} />
              </button>
              {sleepMenuOpen && (
                <div className="absolute bottom-full right-0 mb-2 w-40 rounded-xl border border-white/15 bg-[#0c111d] p-1.5 shadow-2xl">
                  <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
                    Sleep Timer
                  </p>
                  {[15, 30, 60].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => {
                        startSleepTimer(mins);
                        setSleepMenuOpen(false);
                      }}
                      className="block w-full rounded-lg px-2 py-1.5 text-left text-xs text-white/80 hover:bg-white/10"
                    >
                      {mins} minutes
                    </button>
                  ))}
                  {sleepSecondsRemaining !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        cancelSleepTimer();
                        setSleepMenuOpen(false);
                      }}
                      className="mt-1 block w-full rounded-lg px-2 py-1.5 text-left text-xs text-rose-300 hover:bg-rose-500/15"
                    >
                      Cancel timer
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Queue Toggle */}
            <button
              type="button"
              onClick={() => setIsQueueOpen((prev) => !prev)}
              aria-label="Toggle playlist queue"
              title="Queue"
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                isQueueOpen
                  ? "bg-white/15 text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <ListMusic size={16} />
            </button>

            {/* Party Mode */}
            <button
              type="button"
              onClick={() => {
                setIsPartyMode(true);
                setIsFullScreen(true);
              }}
              aria-label="Open Party Mode"
              title="Party Mode"
              className="hidden h-8 w-8 items-center justify-center rounded-full text-purple-300 transition hover:bg-purple-500/20 sm:flex"
            >
              <Sparkles size={15} />
            </button>

            {/* Full-screen */}
            <button
              type="button"
              onClick={() => {
                setIsPartyMode(false);
                setIsFullScreen(true);
              }}
              aria-label="Full screen player"
              title="Full-Screen Player (F)"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <Maximize2 size={15} />
            </button>

            {/* Minimize */}
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              aria-label="Minimize player"
              title="Minimize"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default GlobalPlayer;
