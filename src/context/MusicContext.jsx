import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import YouTubePlayer from "../components/YouTubePlayer";
import { getPlaylistSongs } from "../services/youtubeApi";
import { getMode } from "../config/modes";
import { getCuratedPlaylist } from "../config/playlists";
import { getPlaylistIdForMode } from "../data/playlists";
import { MusicContext } from "./useAppContexts";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function MusicProvider({ children }) {
  const [activeContext, setActiveContext] = useState(() =>
    readJSON("beatverse_active_mode", {
      categoryId: "vehicle",
      modeId: "tractor",
      label: "Tractor",
      playlistId: getPlaylistIdForMode("vehicle", "tractor"),
    })
  );
  const [queue, setQueue] = useState(() =>
    getCuratedPlaylist("vehicle", "tractor")
  );
  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = localStorage.getItem("currentSongIndex");
    const parsed = saved !== null ? Number(saved) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  });

  const [player, setPlayer] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [initialPlayerPlaylistId, setInitialPlayerPlaylistId] = useState(null);
  const [trackRequest, requestTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(() =>
    readJSON("beatverse_volume", 85)
  );
  const [isMuted, setIsMuted] = useState(() =>
    readJSON("beatverse_muted", false)
  );
  const [shuffle, setShuffle] = useState(() =>
    readJSON("beatverse_shuffle", false)
  );
  const [repeat, setRepeat] = useState(() =>
    readJSON("beatverse_repeat", "all")
  ); // "off" | "all" | "one"

  const [favourites, setFavourites] = useState(() =>
    readJSON("beatverse_favourites", [])
  );
  const [recentlyPlayed, setRecentlyPlayed] = useState(() =>
    readJSON("beatverse_recently_played", [])
  );
  const [customPlaylists, setCustomPlaylists] = useState(() =>
    readJSON("beatverse_custom_playlists", [])
  );

  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isPartyMode, setIsPartyMode] = useState(false);

  const [sleepSecondsRemaining, setSleepSecondsRemaining] = useState(null);
  const [playbackNotice, setPlaybackNotice] = useState(null);
  const [playlistSource, setPlaylistSource] = useState("youtube-iframe");
  const [isLoadingQueue, setIsLoadingQueue] = useState(false);

  const autoPlayOnLoadRef = useRef(false);
  const loadedVideoIdRef = useRef(null);
  const consecutiveErrorsRef = useRef(0);

  // Native YouTube playlist tracking refs for single reusable YT.Player
  const isNativePlaylistRef = useRef(false);
  const activePlaylistIdRef = useRef(null);
  const activeModeRef = useRef({ categoryId: "vehicle", modeId: "tractor", label: "Tractor" });
  const pendingPlaylistRef = useRef(null);
  const hasPlayedBeforeRef = useRef(false);
  const videoMetaCacheRef = useRef(new Map());
  const lastTrackedRecentIdRef = useRef(null);

  const safeIndex =
    queue.length > 0 ? Math.min(Math.max(currentIndex, 0), queue.length - 1) : -1;
  const currentSong = safeIndex >= 0 ? queue[safeIndex] : null;

  // Persist user preferences and lists
  useEffect(() => {
    localStorage.setItem("beatverse_active_mode", JSON.stringify(activeContext));
  }, [activeContext]);

  useEffect(() => {
    if (safeIndex >= 0) {
      localStorage.setItem("currentSongIndex", String(safeIndex));
    }
  }, [safeIndex]);

  useEffect(() => {
    localStorage.setItem("beatverse_volume", JSON.stringify(volume));
  }, [volume]);

  useEffect(() => {
    localStorage.setItem("beatverse_muted", JSON.stringify(isMuted));
  }, [isMuted]);

  useEffect(() => {
    localStorage.setItem("beatverse_shuffle", JSON.stringify(shuffle));
  }, [shuffle]);

  useEffect(() => {
    localStorage.setItem("beatverse_repeat", JSON.stringify(repeat));
  }, [repeat]);

  useEffect(() => {
    localStorage.setItem("beatverse_favourites", JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem(
      "beatverse_recently_played",
      JSON.stringify(recentlyPlayed)
    );
  }, [recentlyPlayed]);

  useEffect(() => {
    localStorage.setItem(
      "beatverse_custom_playlists",
      JSON.stringify(customPlaylists)
    );
  }, [customPlaylists]);

  const recordRecentlyPlayed = useCallback((track) => {
    if (!track?.id || lastTrackedRecentIdRef.current === track.id) return;
    lastTrackedRecentIdRef.current = track.id;
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((item) => item.id !== track.id);
      return [{ ...track, playedAt: Date.now() }, ...filtered].slice(0, 30);
    });
  }, []);

  // Sync metadata & queue from the single YouTube IFrame Player during native playlist playback
  const syncFromYouTubePlayer = useCallback(
    (ytPlayer) => {
      if (!ytPlayer || !isNativePlaylistRef.current) return;

      const modeMeta = activeModeRef.current;
      const videoData =
        typeof ytPlayer.getVideoData === "function"
          ? ytPlayer.getVideoData()
          : null;

      if (videoData?.video_id) {
        const existing = videoMetaCacheRef.current.get(videoData.video_id) || {};
        const nextTitle = videoData.title?.trim() || existing.title;
        const nextChannel =
          videoData.author?.trim() || existing.channel || modeMeta.label;
        if (nextTitle) {
          videoMetaCacheRef.current.set(videoData.video_id, {
            title: nextTitle,
            channel: nextChannel,
          });
        }
      }

      const ytIds =
        typeof ytPlayer.getPlaylist === "function" ? ytPlayer.getPlaylist() : null;
      const ytIndex =
        typeof ytPlayer.getPlaylistIndex === "function"
          ? ytPlayer.getPlaylistIndex()
          : -1;

      if (Array.isArray(ytIds) && ytIds.length > 0) {
        setQueue((prevQueue) => {
          let changed = prevQueue.length !== ytIds.length;
          const nextQueue = ytIds.map((vid, idx) => {
            const cached = videoMetaCacheRef.current.get(vid);
            const prevItem = prevQueue[idx];
            const title =
              cached?.title ||
              (prevItem?.id === vid && prevItem.title) ||
              `${modeMeta.label} • Track ${idx + 1}`;
            const channel =
              cached?.channel ||
              (prevItem?.id === vid && prevItem.channel) ||
              modeMeta.label;

            if (
              !prevItem ||
              prevItem.id !== vid ||
              prevItem.title !== title ||
              prevItem.channel !== channel
            ) {
              changed = true;
            }

            return {
              id: vid,
              title,
              channel,
              thumbnail: `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`,
              language: prevItem?.language || "YouTube",
              categoryId: modeMeta.categoryId,
              modeId: modeMeta.modeId,
            };
          });
          return changed ? nextQueue : prevQueue;
        });

        if (ytIndex >= 0 && ytIndex < ytIds.length) {
          setCurrentIndex((prev) => (prev === ytIndex ? prev : ytIndex));
          const activeVid = ytIds[ytIndex];
          const cached = videoMetaCacheRef.current.get(activeVid);
          if (cached?.title && ytPlayer.getPlayerState?.() === 1) {
            recordRecentlyPlayed({
              id: activeVid,
              title: cached.title,
              channel: cached.channel || modeMeta.label,
              thumbnail: `https://i.ytimg.com/vi/${activeVid}/mqdefault.jpg`,
              language: "YouTube",
              categoryId: modeMeta.categoryId,
              modeId: modeMeta.modeId,
            });
          }
        }
      }
    },
    [recordRecentlyPlayed]
  );

  // Load individual video when playing custom/search/favourites track lists (non-native playlist mode)
  useEffect(() => {
    if (!player || !currentSong) return;
    if (isNativePlaylistRef.current) return;
    if (loadedVideoIdRef.current === currentSong.id) return;

    loadedVideoIdRef.current = currentSong.id;

    if (autoPlayOnLoadRef.current) {
      if (typeof player.loadVideoById === "function") {
        player.loadVideoById(currentSong.id);
      }
    } else if (typeof player.cueVideoById === "function") {
      player.cueVideoById(currentSong.id);
    }

    const trackTimer = setTimeout(() => {
      setCurrentTime(0);
      setDuration(0);

    }, 0);

    return () => clearTimeout(trackTimer);
  }, [player, currentSong, trackRequest]);

  // Sync volume & mute to player
  useEffect(() => {
    if (!player) return;
    if (typeof player.setVolume === "function") {
      player.setVolume(volume);
    }
    if (isMuted && typeof player.mute === "function") {
      player.mute();
    } else if (!isMuted && typeof player.unMute === "function") {
      player.unMute();
    }
  }, [player, volume, isMuted]);

  // Poll playback progress & sync YouTube playlist metadata
  useEffect(() => {
    if (!player) return;
    const interval = setInterval(() => {
      if (typeof player.getCurrentTime === "function") {
        setCurrentTime(player.getCurrentTime() || 0);
      }
      if (typeof player.getDuration === "function") {
        const rawDur = player.getDuration() || 0;
        setDuration(
          Number.isFinite(rawDur) && rawDur > 0 && rawDur < 36000 ? rawDur : 0
        );
      }
      if (isNativePlaylistRef.current) {
        syncFromYouTubePlayer(player);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [player, syncFromYouTubePlayer]);

  // Auto-dismiss transient notices
  useEffect(() => {
    if (!playbackNotice) return;
    const timer = setTimeout(() => setPlaybackNotice(null), 4500);
    return () => clearTimeout(timer);
  }, [playbackNotice]);

  // Sleep timer countdown
  useEffect(() => {
    if (sleepSecondsRemaining === null) return;
    const timer = setInterval(() => {
      setSleepSecondsRemaining((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          player?.pauseVideo?.();
          setIsPlaying(false);
          setPlaybackNotice("Sleep timer ended — playback paused.");
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [sleepSecondsRemaining, player]);

  const loadNativePlaylistOnPlayer = useCallback(
    (ytPlayer, playlistId, startIndex = 0) => {
      if (!ytPlayer || !playlistId) return;
      // Stop the previous playlist cleanly before loading the new one
      if (hasPlayedBeforeRef.current && typeof ytPlayer.stopVideo === "function") {
        try {
          ytPlayer.stopVideo();
        } catch {
          // ignore if player has not started yet
        }
      }
      hasPlayedBeforeRef.current = true;
      if (typeof ytPlayer.loadPlaylist === "function") {
        ytPlayer.loadPlaylist({
          list: playlistId,
          listType: "playlist",
          index: startIndex,
        });
      }
    },
    []
  );

  const handlePlayPause = useCallback(() => {
    if (!player) {
      setPlaybackNotice("Waiting for YouTube. If it doesn’t load, tap Retry.");
      return;
    }
    setHasStarted(true);
    autoPlayOnLoadRef.current = true;
    if (isPlaying) {
      player.pauseVideo?.();
      setIsPlaying(false);
    } else {
      if (
        isNativePlaylistRef.current &&
        activePlaylistIdRef.current &&
        (!player.getPlaylist?.() || player.getPlaylist().length === 0)
      ) {
        loadNativePlaylistOnPlayer(player, activePlaylistIdRef.current, Math.max(0, safeIndex));
      } else {
        player.playVideo?.();
      }
    }
  }, [player, isPlaying, loadNativePlaylistOnPlayer, safeIndex]);

  const hasLoadedNativeQueue = useCallback(
    (ytPlayer) => {
      const list = ytPlayer?.getPlaylist?.();
      return isNativePlaylistRef.current && Array.isArray(list) && list.length > 0;
    },
    []
  );

  const handleNext = useCallback(
    (fromEnded = false) => {
      autoPlayOnLoadRef.current = true;

      if (fromEnded && repeat === "one") {
        if (player && typeof player.seekTo === "function") {
          player.seekTo(0, true);
          player.playVideo?.();
        }
        return;
      }

      if (hasLoadedNativeQueue(player) && typeof player?.nextVideo === "function") {
        player.nextVideo();
        return;
      }

      if (queue.length === 0) return;

      // Switch out of native mode if native playlist did not populate so fallback tracks still advance
      if (isNativePlaylistRef.current && !hasLoadedNativeQueue(player)) {
        isNativePlaylistRef.current = false;
        pendingPlaylistRef.current = null;
        activePlaylistIdRef.current = null;
      }

      if (shuffle && queue.length > 1) {
        let nextIdx = safeIndex;
        while (nextIdx === safeIndex) {
          nextIdx = Math.floor(Math.random() * queue.length);
        }
        loadedVideoIdRef.current = null;
        setCurrentIndex(nextIdx);
        return;
      }

      const nextIdx = safeIndex >= queue.length - 1 ? 0 : safeIndex + 1;
      if (safeIndex >= queue.length - 1 && fromEnded && repeat === "off") {
        setIsPlaying(false);
        return;
      }
      loadedVideoIdRef.current = null;
      requestTrack(n => n + 1);
      setCurrentIndex(nextIdx);
    },
    [queue.length, repeat, shuffle, safeIndex, player, hasLoadedNativeQueue]
  );

  const handlePrevious = useCallback(() => {
    autoPlayOnLoadRef.current = true;
    if (currentTime > 4 && player?.seekTo) {
      player.seekTo(0, true);
      setCurrentTime(0);
      return;
    }

    if (hasLoadedNativeQueue(player) && typeof player?.previousVideo === "function") {
      player.previousVideo();
      return;
    }

    if (queue.length === 0) return;
    if (isNativePlaylistRef.current && !hasLoadedNativeQueue(player)) {
      isNativePlaylistRef.current = false;
      pendingPlaylistRef.current = null;
      activePlaylistIdRef.current = null;
    }
    loadedVideoIdRef.current = null;
    setCurrentIndex((prev) => (prev <= 0 ? queue.length - 1 : prev - 1));
  }, [queue.length, currentTime, player, hasLoadedNativeQueue]);

  const handleSeek = useCallback(
    (time) => {
      if (!player) return;
      player.seekTo?.(time, true);
      setCurrentTime(time);
    },
    [player]
  );

  const selectSongAtIndex = useCallback(
    (index) => {
      if (index < 0 || index >= queue.length) return;
      setHasStarted(true);
      autoPlayOnLoadRef.current = true;

      if (hasLoadedNativeQueue(player) && typeof player?.playVideoAt === "function") {
        setCurrentIndex(index);
        player.playVideoAt(index);
        return;
      }

      if (isNativePlaylistRef.current && !hasLoadedNativeQueue(player)) {
        isNativePlaylistRef.current = false;
        pendingPlaylistRef.current = null;
        activePlaylistIdRef.current = null;
      }
      loadedVideoIdRef.current = null;
      requestTrack(n => n + 1);
      setCurrentIndex(index);
    },
    [queue.length, player, hasLoadedNativeQueue]
  );

  const playTrackList = useCallback(
    (tracks, startIndex = 0, contextInfo = null) => {
      if (!tracks || tracks.length === 0) return;
      consecutiveErrorsRef.current = 0;
      setInitialPlayerPlaylistId(null);
      setPlaybackNotice(null);
      requestTrack(n => n + 1);
      // Stop any running native playlist before switching to track list
      if (isNativePlaylistRef.current && player?.stopVideo) {
        player.stopVideo();
      }
      isNativePlaylistRef.current = false;
      pendingPlaylistRef.current = null;
      activePlaylistIdRef.current = null;

      setHasStarted(true);
      autoPlayOnLoadRef.current = true;
      loadedVideoIdRef.current = null;
      setPlaylistSource("curated");
      setQueue(tracks);
      setCurrentIndex(Math.min(Math.max(startIndex, 0), tracks.length - 1));
      if (contextInfo) {
        activeModeRef.current = contextInfo;
        setActiveContext(contextInfo);
      }
    },
    [player]
  );

  // Dynamically load & play the mode's YouTube playlist using the single reusable player
  const enterModeAndPlay = useCallback(
    async (categoryId, modeId) => {
      const mode = getMode(categoryId, modeId);
      if (!mode) return [];

      const playlistId =
        getPlaylistIdForMode(categoryId, modeId) || mode.youtubePlaylistId;

      setHasStarted(true);
      if (playlistId) {
        setInitialPlayerPlaylistId(playlistId);
      }
      consecutiveErrorsRef.current = 0;

      // Avoid restarting if the exact same mode playlist is already loaded and active
      if (
        isNativePlaylistRef.current &&
        activePlaylistIdRef.current === playlistId &&
        activeModeRef.current.categoryId === categoryId &&
        activeModeRef.current.modeId === modeId
      ) {
        return [];
      }

      setPlaybackNotice(null);
      activeModeRef.current = {
        categoryId,
        modeId,
        label: mode.name,
        playlistId,
      };
      setActiveContext({
        categoryId,
        modeId,
        label: mode.name,
        playlistId,
      });

      isNativePlaylistRef.current = Boolean(playlistId);
      activePlaylistIdRef.current = playlistId;
      loadedVideoIdRef.current = null;
      autoPlayOnLoadRef.current = true;
      setCurrentTime(0);
      setDuration(0);

      // Seed initial queue immediately while YouTube IFrame loads the live playlist
      const fallbackTracks = getCuratedPlaylist(categoryId, modeId);
      setQueue(
        fallbackTracks.length > 0
          ? fallbackTracks
          : [
              {
                id: playlistId,
                title: `${mode.name} — Loading YouTube Playlist...`,
                channel: mode.displayTitle,
                thumbnail: mode.backgroundImage,
                categoryId,
                modeId,
              },
            ]
      );
      setCurrentIndex(0);

      if (playlistId) {
        setPlaylistSource("youtube-iframe");
        if (player && typeof player.loadPlaylist === "function") {
          pendingPlaylistRef.current = null;
          loadNativePlaylistOnPlayer(player, playlistId, 0);
        } else {
          pendingPlaylistRef.current = { playlistId, startIndex: 0 };
        }

        // Optional: if VITE_YOUTUBE_API_KEY is configured, enrich queue titles/thumbnails upfront
        setIsLoadingQueue(true);
        const { songs, source } = await getPlaylistSongs(
          playlistId,
          categoryId,
          modeId
        );
        setIsLoadingQueue(false);
        if (
          source === "youtube" &&
          songs.length > 0 &&
          activePlaylistIdRef.current === playlistId
        ) {
          songs.forEach((s) => {
            videoMetaCacheRef.current.set(s.id, {
              title: s.title,
              channel: s.channel,
            });
          });
          setPlaylistSource("youtube");
          if (!player?.getPlaylist?.()?.length) setQueue(songs);
        }
        return songs;
      }

      return fallbackTracks;
    },
    [player, loadNativePlaylistOnPlayer]
  );

  const loadModeQueue = useCallback(async (categoryId, modeId, autoPlay = false) => {
    if (autoPlay) {
      return enterModeAndPlay(categoryId, modeId);
    }
    const mode = getMode(categoryId, modeId);
    if (!mode) return [];
    const playlistId =
      getPlaylistIdForMode(categoryId, modeId) || mode.youtubePlaylistId;
    setIsLoadingQueue(true);
    const { songs, source } = await getPlaylistSongs(
      playlistId,
      categoryId,
      modeId
    );
    setIsLoadingQueue(false);
    setPlaylistSource(source);
    return songs;
  }, [enterModeAndPlay]);

  const setVolume = useCallback((val) => {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    setVolumeState(clamped);
    if (clamped > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  useEffect(() => {
    if (isNativePlaylistRef.current && player && shuffle) player.setShuffle?.(true);
  }, [player, activeContext, shuffle]);

  const toggleShuffle = useCallback(() => {
    if (shuffle && isNativePlaylistRef.current) player?.setShuffle?.(false);
    setShuffle(!shuffle);
  }, [player, shuffle]);

  const cycleRepeat = useCallback(() => {
    const next = repeat === "off" ? "all" : repeat === "all" ? "one" : "off";
    if (isNativePlaylistRef.current) player?.setLoop?.(next === "all");
    setRepeat(next);
  }, [player, repeat]);

  const toggleFavourite = useCallback((track) => {
    if (!track) return;
    setFavourites((prev) => {
      const exists = prev.some((item) => item.id === track.id);
      if (exists) return prev.filter((item) => item.id !== track.id);
      return [{ ...track, likedAt: Date.now() }, ...prev];
    });
  }, []);

  const isFavourite = useCallback(
    (trackId) => favourites.some((item) => item.id === trackId),
    [favourites]
  );

  const createCustomPlaylist = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const newList = {
      id: `pl_${Date.now()}`,
      name: trimmed,
      tracks: [],
      createdAt: Date.now(),
    };
    setCustomPlaylists((prev) => [newList, ...prev]);
    return newList;
  }, []);

  const addTrackToCustomPlaylist = useCallback((playlistId, track) => {
    if (!track) return;
    setCustomPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        if (pl.tracks.some((t) => t.id === track.id)) return pl;
        return { ...pl, tracks: [...pl.tracks, track] };
      })
    );
  }, []);

  const removeTrackFromCustomPlaylist = useCallback((playlistId, trackId) => {
    setCustomPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        return { ...pl, tracks: pl.tracks.filter((t) => t.id !== trackId) };
      })
    );
  }, []);

  const deleteCustomPlaylist = useCallback((playlistId) => {
    setCustomPlaylists((prev) => prev.filter((pl) => pl.id !== playlistId));
  }, []);

  const startSleepTimer = useCallback((minutes) => {
    if (!minutes || minutes <= 0) {
      setSleepSecondsRemaining(null);
      return;
    }
    setSleepSecondsRemaining(Math.round(minutes * 60));
    setPlaybackNotice(`Sleep timer set for ${minutes} min.`);
  }, []);

  const cancelSleepTimer = useCallback(() => {
    setSleepSecondsRemaining(null);
  }, []);

  const clearRecentlyPlayed = useCallback(() => {
    setRecentlyPlayed([]);
  }, []);

  // YouTube player event handlers
  const handlePlayerReady = useCallback(
    (ytPlayer) => {
      setPlayer(ytPlayer);
      hasPlayedBeforeRef.current = true;
      if (typeof ytPlayer.getDuration === "function") {
        const rawDur = ytPlayer.getDuration() || 0;
        setDuration(
          Number.isFinite(rawDur) && rawDur > 0 && rawDur < 36000 ? rawDur : 0
        );
      }

      if (pendingPlaylistRef.current?.playlistId) {
        const { playlistId, startIndex } = pendingPlaylistRef.current;
        pendingPlaylistRef.current = null;
        loadNativePlaylistOnPlayer(ytPlayer, playlistId, startIndex || 0);
      } else if (isNativePlaylistRef.current) {
        syncFromYouTubePlayer(ytPlayer);
        if (autoPlayOnLoadRef.current && typeof ytPlayer.playVideo === "function") {
          ytPlayer.playVideo();
        }
      }
    },
    [loadNativePlaylistOnPlayer, syncFromYouTubePlayer]
  );

  const handleStateChange = useCallback(
    (event) => {
      if (event.data === -1) {
        if (isNativePlaylistRef.current) {
          syncFromYouTubePlayer(event.target);
        }
      } else if (event.data === 1) {
        consecutiveErrorsRef.current = 0;
        setPlaybackNotice(null);
        setIsPlaying(true);
        if (!isNativePlaylistRef.current && currentSong) recordRecentlyPlayed(currentSong);
        if (isNativePlaylistRef.current) {
          if (typeof event.target?.setLoop === "function") {
            event.target.setLoop(repeat === "all");
          }
          syncFromYouTubePlayer(event.target);
        }
      } else if (event.data === 2) {
        setIsPlaying(false);
      } else if (event.data === 5) {
        if (isNativePlaylistRef.current) {
          syncFromYouTubePlayer(event.target);
        }
        if (autoPlayOnLoadRef.current && typeof event.target?.playVideo === "function") {
          event.target.playVideo();
        }
      } else if (event.data === 0) {
        setIsPlaying(false);
        if (isNativePlaylistRef.current) {
          if (repeat === "one") {
            event.target?.seekTo?.(0, true);
            event.target?.playVideo?.();
          } else {
            syncFromYouTubePlayer(event.target);
          }
        } else {
          handleNext(true);
        }
      }
    },
    [handleNext, repeat, currentSong, recordRecentlyPlayed, syncFromYouTubePlayer]
  );

  const handlePlayerError = useCallback(
    (event) => {
      consecutiveErrorsRef.current += 1;
      const errCode = event?.data;
      if (errCode === 153 || consecutiveErrorsRef.current >= Math.min(4, queue.length)) {
        setIsPlaying(false);
        setPlaybackNotice(
          `YouTube embed blocked (${errCode || "restricted"}). Try another mode or tap Play.`
        );
        return;
      }
      setPlaybackNotice("Skipping restricted track...");
      handleNext(false);
    },
    [handleNext, queue.length]
  );

  // Media Session API integration for lock-screen / hardware controls
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    if (!currentSong) return;

    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: currentSong.title,
        artist: currentSong.channel || "BEATVERSE",
        album: activeContext?.label || "BEATVERSE",
        artwork: currentSong.thumbnail
          ? [{ src: currentSong.thumbnail, sizes: "320x180", type: "image/jpeg" }]
          : [],
      });

      navigator.mediaSession.setActionHandler("play", () => handlePlayPause());
      navigator.mediaSession.setActionHandler("pause", () => handlePlayPause());
      navigator.mediaSession.setActionHandler("previoustrack", () =>
        handlePrevious()
      );
      navigator.mediaSession.setActionHandler("nexttrack", () =>
        handleNext(false)
      );
    } catch {
      // Ignore browsers that restrict specific MediaSession actions
    }
  }, [currentSong, activeContext, handlePlayPause, handlePrevious, handleNext]);

  // Global keyboard shortcuts (ignored while typing inside inputs/textareas)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (!hasStarted || e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.code === "Space" && tag !== "button") {
        e.preventDefault();
        handlePlayPause();
      } else if (e.key === "ArrowRight" && !e.shiftKey) {
        handleNext(false);
      } else if (e.key === "ArrowLeft" && !e.shiftKey) {
        handlePrevious();
      } else if (e.key.toLowerCase() === "m") {
        toggleMute();
      } else if (e.key.toLowerCase() === "s") {
        toggleShuffle();
      } else if (e.key.toLowerCase() === "f") {
        setIsFullScreen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsFullScreen(false);
        setIsPartyMode(false);
        setIsQueueOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasStarted, handlePlayPause, handleNext, handlePrevious, toggleMute, toggleShuffle]);

  const value = useMemo(
    () => ({
      activeContext,
      setActiveContext,
      hasStarted,
      queue,
      setQueue,
      currentIndex: safeIndex,
      currentSong,
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      shuffle,
      repeat,
      favourites,
      recentlyPlayed,
      customPlaylists,
      isQueueOpen,
      setIsQueueOpen,
      isMinimized,
      setIsMinimized,
      isFullScreen,
      setIsFullScreen,
      isPartyMode,
      setIsPartyMode,
      sleepSecondsRemaining,
      playbackNotice,
      setPlaybackNotice,
      playlistSource,
      isLoadingQueue,
      handlePlayPause,
      handleNext,
      handlePrevious,
      handleSeek,
      selectSongAtIndex,
      playTrackList,
      enterModeAndPlay,
      loadModeQueue,
      setVolume,
      toggleMute,
      toggleShuffle,
      cycleRepeat,
      toggleFavourite,
      isFavourite,
      createCustomPlaylist,
      addTrackToCustomPlaylist,
      removeTrackFromCustomPlaylist,
      deleteCustomPlaylist,
      startSleepTimer,
      cancelSleepTimer,
      clearRecentlyPlayed,
    }),
    [
      activeContext,
      hasStarted,
      queue,
      safeIndex,
      currentSong,
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      shuffle,
      repeat,
      favourites,
      recentlyPlayed,
      customPlaylists,
      isQueueOpen,
      isMinimized,
      isFullScreen,
      isPartyMode,
      sleepSecondsRemaining,
      playbackNotice,
      playlistSource,
      isLoadingQueue,
      handlePlayPause,
      handleNext,
      handlePrevious,
      handleSeek,
      selectSongAtIndex,
      playTrackList,
      enterModeAndPlay,
      loadModeQueue,
      setVolume,
      toggleMute,
      toggleShuffle,
      cycleRepeat,
      toggleFavourite,
      isFavourite,
      createCustomPlaylist,
      addTrackToCustomPlaylist,
      removeTrackFromCustomPlaylist,
      deleteCustomPlaylist,
      startSleepTimer,
      cancelSleepTimer,
      clearRecentlyPlayed,
    ]
  );

  return (
    <MusicContext.Provider value={value}>
      {hasStarted && (
        <YouTubePlayer
          initialPlaylistId={initialPlayerPlaylistId}
          videoId={currentSong?.id}
          onBlocked={() => {
            setIsPlaying(false);
            setPlaybackNotice("Autoplay blocked. Tap Play to start.");
          }}
          onReady={handlePlayerReady}
          onStateChange={handleStateChange}
          onError={handlePlayerError}
        />
      )}
      {children}
    </MusicContext.Provider>
  );
}
