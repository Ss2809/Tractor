import { getCuratedPlaylist } from "../config/playlists";
import playlists from "../data/playlists";

const DEFAULT_TRACTOR_PLAYLIST_ID = playlists.vehicle.tractor;

export function getConfiguredYoutubeApiKey() {
  if (typeof window !== "undefined") {
    const userKey = localStorage.getItem("beatverse_youtube_api_key");
    if (userKey && userKey.trim()) {
      return userKey.trim();
    }
  }
  return import.meta.env.VITE_YOUTUBE_API_KEY || "";
}

export function extractYoutubePlaylistId(input) {
  if (!input) return "";
  const trimmed = input.trim();
  const listMatch = trimmed.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  if (listMatch) return listMatch[1];
  if (/^[a-zA-Z0-9_-]{10,}$/.test(trimmed)) return trimmed;
  return "";
}

export async function fetchYoutubePlaylist(playlistId, categoryId = "vehicle", modeId = "tractor") {
  const apiKey = getConfiguredYoutubeApiKey();
  if (!apiKey) {
    throw new Error("NO_API_KEY");
  }

  const url =
    "https://www.googleapis.com/youtube/v3/playlistItems" +
    "?part=snippet,contentDetails" +
    `&playlistId=${encodeURIComponent(playlistId)}` +
    "&maxResults=50" +
    `&key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url);
  if (!response.ok) {
    const errPayload = await response.json().catch(() => ({}));
    const reason = errPayload?.error?.message || "Failed to fetch YouTube playlist";
    throw new Error(reason);
  }

  const data = await response.json();
  return (data.items || [])
    .filter(
      (item) =>
        item.snippet?.resourceId?.videoId &&
        item.snippet?.title !== "Deleted video" &&
        item.snippet?.title !== "Private video"
    )
    .map((item) => ({
      id: item.snippet.resourceId.videoId,
      title: item.snippet.title,
      thumbnail:
        item.snippet.thumbnails?.medium?.url ||
        item.snippet.thumbnails?.default?.url ||
        `https://i.ytimg.com/vi/${item.snippet.resourceId.videoId}/mqdefault.jpg`,
      channel: item.snippet.videoOwnerChannelTitle || "YouTube",
      language: "Mixed",
      tags: [categoryId, modeId],
      categoryId,
      modeId,
    }));
}

// Preserved original Tractor API function with graceful curated fallback
export async function getPlaylistSongs(
  playlistId = DEFAULT_TRACTOR_PLAYLIST_ID,
  categoryId = "vehicle",
  modeId = "tractor"
) {
  const apiKey = getConfiguredYoutubeApiKey();

  if (!apiKey || !playlistId) {
    return {
      songs: getCuratedPlaylist(categoryId, modeId),
      source: "curated",
      warning: apiKey
        ? null
        : "Playing built-in curated tracks. Add VITE_YOUTUBE_API_KEY in Settings or .env for live YouTube playlist sync.",
    };
  }

  try {
    const songs = await fetchYoutubePlaylist(playlistId, categoryId, modeId);
    if (songs.length > 0) {
      return { songs, source: "youtube", warning: null };
    }
    return {
      songs: getCuratedPlaylist(categoryId, modeId),
      source: "curated",
      warning: "YouTube playlist returned no playable items; loaded curated tracks instead.",
    };
  } catch (error) {
    console.warn("Falling back to curated playlist:", error.message);
    return {
      songs: getCuratedPlaylist(categoryId, modeId),
      source: "curated",
      warning: `YouTube API unavailable (${error.message}). Showing curated tracks.`,
    };
  }
}

export async function searchYouTubeLive(query) {
  const apiKey = getConfiguredYoutubeApiKey();
  if (!apiKey) {
    return { results: [], requiresApiKey: true };
  }

  const url =
    "https://www.googleapis.com/youtube/v3/search" +
    "?part=snippet" +
    "&type=video" +
    "&videoEmbeddable=true" +
    "&maxResults=12" +
    `&q=${encodeURIComponent(query)}` +
    `&key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("YouTube search failed");
  }

  const data = await response.json();
  const results = (data.items || [])
    .filter((item) => item.id?.videoId)
    .map((item) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      channel: item.snippet.channelTitle || "YouTube",
      thumbnail:
        item.snippet.thumbnails?.medium?.url ||
        item.snippet.thumbnails?.default?.url,
      language: "Mixed",
      tags: ["youtube-search"],
      categoryId: "dj",
      modeId: "bollywood-dj",
    }));

  return { results, requiresApiKey: false };
}
