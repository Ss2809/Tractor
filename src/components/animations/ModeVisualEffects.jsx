import { useEffect, useState } from "react";
import { Coffee, Disc3, Pause, Play, RotateCcw } from "lucide-react";
import { useTheme, useMusic } from "../../context/useAppContexts";

const HEART_ITEMS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7 + 5) % 95}%`,
  duration: `${8 + (i % 5) * 2}s`,
  delay: `${(i % 6) * 1.1}s`,
  size: 12 + (i % 4) * 5,
}));

const RAIN_ITEMS = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 3.1) % 100}%`,
  duration: `${1.1 + (i % 5) * 0.25}s`,
  delay: `${(i % 7) * 0.2}s`,
  height: 18 + (i % 4) * 10,
}));

const STAR_ITEMS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 11 + 7) % 96}%`,
  top: `${(i * 13 + 4) % 72}%`,
  size: i % 3 === 0 ? 3 : 2,
  delay: `${(i % 5) * 0.7}s`,
}));

const EQ_BARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  duration: `${0.55 + (i % 5) * 0.14}s`,
  delay: `${(i % 6) * 0.08}s`,
}));

function StudyPomodoroWidget({ accentColor }) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/45 px-4 py-2 backdrop-blur-xl shadow-lg">
      <Coffee size={16} style={{ color: accentColor }} />
      <span className="font-display text-sm font-extrabold tabular-nums text-white">
        {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
      </span>
      <button
        type="button"
        onClick={() => setRunning((p) => !p)}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
        aria-label={running ? "Pause focus timer" : "Start focus timer"}
      >
        {running ? <Pause size={12} /> : <Play size={12} />}
      </button>
      <button
        type="button"
        onClick={() => {
          setRunning(false);
          setSecondsLeft(25 * 60);
        }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/75 hover:bg-white/20"
        aria-label="Reset focus timer"
      >
        <RotateCcw size={12} />
      </button>
    </div>
  );
}

function ModeVisualEffects({ mode }) {
  const { reducedMotion } = useTheme();
  const { isPlaying } = useMusic();

  if (!mode) return null;
  const effect = mode.effectType;

  return (
    <>
      {/* Full-Screen Atmospheric Particles (never block background subject) */}
      <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        {(effect === "floating-hearts" ||
          effect === "marathi-romance" ||
          effect === "crush-glow") &&
          !reducedMotion && (
            <div className="absolute inset-0">
              {HEART_ITEMS.map((h) => (
                <span
                  key={h.id}
                  className="bv-float-up absolute -bottom-8 select-none text-rose-400/50"
                  style={{
                    left: h.left,
                    fontSize: `${h.size}px`,
                    animationDuration: h.duration,
                    animationDelay: h.delay,
                  }}
                >
                  ♥
                </span>
              ))}
            </div>
          )}

        {(effect === "rain-heartbreak" || effect === "lofi-rain") &&
          !reducedMotion && (
            <div className="absolute inset-0">
              {RAIN_ITEMS.map((r) => (
                <span
                  key={r.id}
                  className="bv-rain-drop absolute top-0 w-[1.5px] rounded-full bg-gradient-to-b from-transparent via-sky-200/45 to-sky-300/70"
                  style={{
                    left: r.left,
                    height: `${r.height}px`,
                    animationDuration: r.duration,
                    animationDelay: r.delay,
                  }}
                />
              ))}
            </div>
          )}

        {(effect === "moonlight-stars" || effect === "sleep-cosmos") && (
          <div className="absolute inset-0">
            <div className="absolute right-[10%] top-[14%] h-28 w-28 rounded-full bg-indigo-200/20 blur-2xl" />
            <div className="absolute right-[12%] top-[16%] h-14 w-14 rounded-full border border-white/25 bg-gradient-to-br from-slate-100/80 to-indigo-200/40 shadow-[0_0_50px_rgba(165,180,252,0.4)]" />
            {!reducedMotion &&
              STAR_ITEMS.map((s) => (
                <span
                  key={s.id}
                  className="bv-twinkle absolute rounded-full bg-white"
                  style={{
                    left: s.left,
                    top: s.top,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    animationDelay: s.delay,
                  }}
                />
              ))}
          </div>
        )}

        {(effect === "laser-club" ||
          effect === "edm-stage" ||
          effect === "phonk-drift") &&
          !reducedMotion && (
            <div className="absolute inset-0">
              <div
                className="bv-beam-sweep absolute left-[22%] top-0 h-[120vh] w-44 opacity-30 blur-2xl"
                style={{
                  background: `linear-gradient(to bottom, ${mode.accentColor}66, transparent)`,
                }}
              />
              <div
                className="bv-beam-sweep absolute right-[22%] top-0 h-[120vh] w-44 opacity-30 blur-2xl"
                style={{
                  animationDelay: "-4.5s",
                  background: `linear-gradient(to bottom, ${mode.secondaryColor}66, transparent)`,
                }}
              />
            </div>
          )}

        {effect === "industrial-jcb" && (
          <div
            className="absolute inset-x-0 top-0 h-1.5 opacity-70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #eab308, #eab308 14px, #111827 14px, #111827 28px)",
            }}
          />
        )}

        {effect === "temple-warmth" && (
          <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-amber-500/20 via-orange-500/5 to-transparent" />
        )}

        {/* Decorative DJ equalizer tucked subtly behind the bottom player */}
        {mode.categoryId === "dj" && (
          <div className="absolute bottom-[190px] left-1/2 flex h-10 w-64 -translate-x-1/2 items-end gap-1 opacity-75">
            {EQ_BARS.map((bar) => (
              <span
                key={bar.id}
                className={`flex-1 rounded-t-sm ${
                  isPlaying && !reducedMotion ? "bv-eq-bar" : "h-2 opacity-40"
                }`}
                style={{
                  height: isPlaying && !reducedMotion ? "100%" : "22%",
                  animationDuration: bar.duration,
                  animationDelay: bar.delay,
                  background: `linear-gradient(to top, ${mode.accentColor}, ${mode.secondaryColor})`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Compact Floating Badge Widgets for Special Modes */}
      {effect === "vinyl-90s" && (
        <div className="fixed right-4 top-[44%] z-30 hidden items-center gap-2.5 rounded-full border border-white/15 bg-black/45 p-1.5 pr-4 backdrop-blur-xl md:flex">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400/30 bg-zinc-900 ${
              isPlaying && !reducedMotion ? "animate-spin [animation-duration:4s]" : ""
            }`}
          >
            <Disc3 size={20} className="text-rose-300" />
          </div>
          <div className="text-left">
            <p className="text-[11px] font-bold text-white">90s Vinyl</p>
            <p className="text-[9px] text-white/55">33⅓ RPM</p>
          </div>
        </div>
      )}

      {effect === "sports-cockpit" && (
        <div className="fixed right-6 top-[45%] z-30 hidden rounded-full border border-cyan-400/30 bg-black/45 px-4 py-2 backdrop-blur-xl md:block">
          <span className="text-[11px] font-extrabold tracking-wider text-cyan-300">
            SPORT+ • {isPlaying ? "ACTIVE" : "STANDBY"}
          </span>
        </div>
      )}

      {effect === "study-desk" && (
        <div className="fixed right-6 top-[45%] z-30 hidden md:block">
          <StudyPomodoroWidget accentColor={mode.accentColor} />
        </div>
      )}
    </>
  );
}

export default ModeVisualEffects;
