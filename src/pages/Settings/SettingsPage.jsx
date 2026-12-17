import { Check, Moon, Palette, RotateCcw, Sparkles } from "lucide-react";
import { LANGUAGES, THEME_PRESETS } from "../../config/themes";
import { useTheme, useMusic } from "../../context/useAppContexts";

function SettingsPage() {
  const {
    themeId,
    setThemeId,
    reducedMotion,
    setReducedMotion,
    languageFilter,
    setLanguageFilter,
  } = useTheme();

  const {
    sleepSecondsRemaining,
    startSleepTimer,
    cancelSleepTimer,
    setPlaybackNotice,
  } = useMusic();

  const handleResetAll = () => {
    localStorage.clear();
    setPlaybackNotice("Preferences reset. Reloading...");
    setTimeout(() => window.location.reload(), 500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 pb-32 pt-6 sm:px-6 sm:pt-8 md:pb-28">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-xs text-white/60 sm:text-sm">
          Customize theme, animations, language, and sleep timer.
        </p>
      </div>

      {/* Theme Presets */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:rounded-3xl sm:p-6">
        <div className="mb-3.5 flex items-center gap-2">
          <Palette size={17} className="text-sky-400" />
          <h2 className="font-display text-base font-bold text-white sm:text-lg">
            Theme & Motion
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {Object.values(THEME_PRESETS).map((preset) => {
            const active = themeId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setThemeId(preset.id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? "border-white bg-white/10"
                    : "border-white/10 bg-black/25 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-4 w-4 rounded-full border border-white/25"
                    style={{ backgroundColor: preset.surface }}
                  />
                  {active && <Check size={14} className="text-emerald-400" />}
                </div>
                <p className="mt-2.5 text-sm font-bold text-white">{preset.name}</p>
                <p className="mt-0.5 text-[11px] text-white/55">{preset.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-white">Reduced Motion</p>
            <p className="text-xs text-white/55">
              Turns off background particles, rain, and stage beam animations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReducedMotion((p) => !p)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              reducedMotion
                ? "bg-emerald-500 text-slate-950"
                : "bg-white/10 text-white/75"
            }`}
          >
            {reducedMotion ? "On" : "Off"}
          </button>
        </div>
      </section>

      {/* Preferred Language */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:rounded-3xl sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={17} className="text-emerald-400" />
          <h2 className="font-display text-base font-bold text-white sm:text-lg">
            Language Filter
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguageFilter(lang.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                languageFilter === lang.id
                  ? "border-white bg-white text-slate-950"
                  : "border-white/10 bg-white/[0.04] text-white/70 hover:text-white"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>

      {/* Sleep Timer */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:rounded-3xl sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <Moon size={17} className="text-indigo-400" />
          <h2 className="font-display text-base font-bold text-white sm:text-lg">
            Sleep Timer
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[15, 30, 60].map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => startSleepTimer(mins)}
              className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-bold text-white hover:bg-white/15"
            >
              {mins} min
            </button>
          ))}
          {sleepSecondsRemaining !== null && (
            <button
              type="button"
              onClick={cancelSleepTimer}
              className="rounded-full border border-rose-400/35 bg-rose-500/15 px-4 py-1.5 text-xs font-bold text-rose-300"
            >
              Cancel ({Math.ceil(sleepSecondsRemaining / 60)}m left)
            </button>
          )}
        </div>
      </section>

      {/* Reset */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleResetAll}
          className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
        >
          <RotateCcw size={14} />
          Reset Preferences
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;
