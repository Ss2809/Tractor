import { useEffect, useMemo, useState } from "react";
import { THEME_PRESETS } from "../config/themes";
import { ThemeContext } from "./useAppContexts";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() =>
    readStorage("beatverse_theme_id", "obsidian")
  );
  const [reducedMotion, setReducedMotion] = useState(() => {
    const stored = readStorage("beatverse_reduced_motion", null);
    if (stored !== null) return stored;
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });
  const [languageFilter, setLanguageFilter] = useState(() =>
    readStorage("beatverse_language_filter", "all")
  );
  const [customBackgrounds, setCustomBackgrounds] = useState(() =>
    readStorage("beatverse_custom_backgrounds", {})
  );
  const [youtubeApiKey, setYoutubeApiKey] = useState(() => {
    try {
      return localStorage.getItem("beatverse_youtube_api_key") || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    localStorage.setItem("beatverse_theme_id", JSON.stringify(themeId));
  }, [themeId]);

  useEffect(() => {
    localStorage.setItem("beatverse_reduced_motion", JSON.stringify(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    localStorage.setItem("beatverse_language_filter", JSON.stringify(languageFilter));
  }, [languageFilter]);

  useEffect(() => {
    localStorage.setItem(
      "beatverse_custom_backgrounds",
      JSON.stringify(customBackgrounds)
    );
  }, [customBackgrounds]);

  const updateYoutubeApiKey = (val) => {
    const trimmed = val.trim();
    setYoutubeApiKey(trimmed);
    if (trimmed) {
      localStorage.setItem("beatverse_youtube_api_key", trimmed);
    } else {
      localStorage.removeItem("beatverse_youtube_api_key");
    }
  };

  const setModeBackground = (modeKey, url) => {
    setCustomBackgrounds((prev) => {
      if (!url || !url.trim()) {
        const next = { ...prev };
        delete next[modeKey];
        return next;
      }
      return { ...prev, [modeKey]: url.trim() };
    });
  };

  const currentTheme = THEME_PRESETS[themeId] || THEME_PRESETS.obsidian;

  const value = useMemo(
    () => ({
      themeId,
      setThemeId,
      currentTheme,
      reducedMotion,
      setReducedMotion,
      languageFilter,
      setLanguageFilter,
      customBackgrounds,
      setModeBackground,
      youtubeApiKey,
      updateYoutubeApiKey,
    }),
    [themeId, currentTheme, reducedMotion, languageFilter, customBackgrounds, youtubeApiKey]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
