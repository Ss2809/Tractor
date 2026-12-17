import { MODES } from "../config/modes";
import { getAllCuratedTracks } from "../config/playlists";

// Rule-based recommendation engine designed to be easily swapped or extended with AI.
export function getSmartRecommendations({
  recentlyPlayed = [],
  favourites = [],
  languageFilter = "all",
  hour = new Date().getHours(),
}) {
  const preferredModes = new Map();

  const addWeight = (categoryId, modeId, weight) => {
    if (!categoryId || !modeId) return;
    const key = `${categoryId}/${modeId}`;
    preferredModes.set(key, (preferredModes.get(key) || 0) + weight);
  };

  // Time-of-day baseline context
  if (hour >= 5 && hour < 10) {
    addWeight("mood", "devotional", 2);
    addWeight("mood", "motivation", 2);
    addWeight("vehicle", "tractor", 2);
  } else if (hour >= 10 && hour < 17) {
    addWeight("mood", "study-coding", 2);
    addWeight("vehicle", "bus", 1.5);
    addWeight("mood", "gym", 1.5);
  } else if (hour >= 17 && hour < 22) {
    addWeight("dj", "marathi-dj", 2);
    addWeight("vehicle", "truck", 2);
    addWeight("romantic", "crush-vibes", 1.5);
  } else {
    addWeight("romantic", "late-night-romance", 2.5);
    addWeight("mood", "lofi", 2.5);
    addWeight("mood", "relax-sleep", 2);
  }

  // Personalization from recently played & favourites
  recentlyPlayed.slice(0, 12).forEach((track, idx) => {
    addWeight(track.categoryId, track.modeId, Math.max(0.5, 3 - idx * 0.2));
  });

  favourites.forEach((track) => {
    addWeight(track.categoryId, track.modeId, 3);
  });

  const rankedModes = [...MODES]
    .map((mode) => {
      const key = `${mode.categoryId}/${mode.id}`;
      const score = preferredModes.get(key) || 0.5;
      const languageBoost =
        languageFilter !== "all" && mode.languages.includes(languageFilter)
          ? 2.5
          : 0;
      return {
        ...mode,
        score: score + languageBoost,
        reason: buildRecommendationReason(mode, hour, recentlyPlayed, favourites),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const allTracks = getAllCuratedTracks();
  const favIds = new Set(favourites.map((f) => f.id));
  const recentIds = new Set(recentlyPlayed.slice(0, 5).map((r) => r.id));

  const recommendedTracks = allTracks
    .filter((track) =>
      languageFilter === "all" ? true : track.language === languageFilter
    )
    .sort((a, b) => {
      const keyA = `${a.categoryId}/${a.modeId}`;
      const keyB = `${b.categoryId}/${b.modeId}`;
      const scoreA =
        (preferredModes.get(keyA) || 0) +
        (favIds.has(a.id) ? 0.5 : 0) -
        (recentIds.has(a.id) ? 1 : 0);
      const scoreB =
        (preferredModes.get(keyB) || 0) +
        (favIds.has(b.id) ? 0.5 : 0) -
        (recentIds.has(b.id) ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, 8);

  return {
    recommendedModes: rankedModes,
    recommendedTracks,
  };
}

function buildRecommendationReason(mode, hour, recentlyPlayed, favourites) {
  const matchedFav = favourites.some(
    (f) => f.categoryId === mode.categoryId && f.modeId === mode.id
  );
  if (matchedFav) return "Based on your favourites";

  const matchedRecent = recentlyPlayed.some(
    (r) => r.categoryId === mode.categoryId && r.modeId === mode.id
  );
  if (matchedRecent) return "Because you listened recently";

  if (hour >= 22 || hour < 5) return "Late-night vibe pick";
  if (hour >= 5 && hour < 10) return "Fresh morning pick";
  if (hour >= 17 && hour < 22) return "Evening energy pick";
  return "Focus & road vibe pick";
}
