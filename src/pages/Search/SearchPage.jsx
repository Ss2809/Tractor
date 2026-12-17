import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Globe, Search as SearchIcon } from "lucide-react";
import { MODES } from "../../config/modes";
import { getAllCuratedTracks } from "../../config/playlists";
import { LANGUAGES } from "../../config/themes";
import { useTheme, useMusic } from "../../context/useAppContexts";
import {
  getConfiguredYoutubeApiKey,
  searchYouTubeLive,
} from "../../services/youtubeApi";
import ModeCard from "../../components/cards/ModeCard";
import TrackRow from "../../components/music/TrackRow";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") || "");
  const [liveResults, setLiveResults] = useState([]);
  const [searchingLive, setSearchingLive] = useState(false);
  const [liveError, setLiveError] = useState(null);

  const { languageFilter, setLanguageFilter } = useTheme();
  const { currentSong, playTrackList } = useMusic();

  const hasApiKey = Boolean(getConfiguredYoutubeApiKey());
  const allTracks = useMemo(() => getAllCuratedTracks(), []);

  const matchedModes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODES.filter((mode) => {
      const langOk =
        languageFilter === "all" || mode.languages.includes(languageFilter);
      if (!langOk) return false;
      if (!q) return true;
      return (
        mode.name.toLowerCase().includes(q) ||
        mode.subtitle.toLowerCase().includes(q) ||
        mode.description.toLowerCase().includes(q) ||
        mode.categoryId.toLowerCase().includes(q)
      );
    });
  }, [query, languageFilter]);

  const matchedTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTracks.filter((track) => {
      const langOk =
        languageFilter === "all" || track.language === languageFilter;
      if (!langOk) return false;
      if (!q) return true;
      return (
        track.title.toLowerCase().includes(q) ||
        track.channel.toLowerCase().includes(q) ||
        track.language.toLowerCase().includes(q) ||
        track.tags?.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allTracks, query, languageFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});

    if (!query.trim() || !hasApiKey) return;
    setSearchingLive(true);
    setLiveError(null);
    try {
      const { results } = await searchYouTubeLive(query.trim());
      setLiveResults(results);
    } catch (err) {
      setLiveError(err.message);
    } finally {
      setSearchingLive(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-36 pt-8 sm:px-6 md:pb-28">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-white">
          Explore & Search
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Search across all 24 BEATVERSE worlds, tracks, and languages.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <SearchIcon
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/45"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Tractor, Lo-Fi, Marathi DJ, 90s Vinyl, Gym..."
              className="w-full rounded-2xl border border-white/15 bg-white/[0.06] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 focus:border-white/35 focus:outline-none"
            />
          </div>
          {hasApiKey && (
            <button
              type="submit"
              disabled={searchingLive}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-xs font-extrabold text-slate-950 transition hover:bg-white/90 disabled:opacity-60"
            >
              <Globe size={15} />
              {searchingLive ? "Searching YouTube..." : "Search YouTube"}
            </button>
          )}
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguageFilter(lang.id)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                languageFilter === lang.id
                  ? "border-white bg-white text-slate-950"
                  : "border-white/10 bg-white/[0.05] text-white/70 hover:text-white"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live YouTube Results if API Key configured */}
      {liveError && (
        <div className="mb-6 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          YouTube Search Error: {liveError}
        </div>
      )}

      {liveResults.length > 0 && (
        <section className="mb-10">
          <h2 className="font-display mb-3 text-lg font-bold text-white">
            Live YouTube Results ({liveResults.length})
          </h2>
          <div className="space-y-2">
            {liveResults.map((track, idx) => (
              <TrackRow
                key={`${track.id}_${idx}`}
                track={track}
                index={idx}
                isActive={currentSong?.id === track.id}
                onPlay={() =>
                  playTrackList(liveResults, idx, {
                    categoryId: "dj",
                    modeId: "bollywood-dj",
                    label: "YouTube Search",
                  })
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Matching Tracks */}
      <section className="mb-10">
        <h2 className="font-display mb-3 text-lg font-bold text-white">
          Matching Tracks ({matchedTracks.length})
        </h2>
        {matchedTracks.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center text-sm text-white/50">
            No built-in tracks match "{query}".
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
            {matchedTracks.slice(0, 20).map((track, idx) => (
              <TrackRow
                key={`${track.id}_${track.modeId}_${idx}`}
                track={track}
                index={idx}
                isActive={currentSong?.id === track.id}
                onPlay={() =>
                  playTrackList(matchedTracks, idx, {
                    categoryId: track.categoryId,
                    modeId: track.modeId,
                    label: "Search Queue",
                  })
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* Matching Modes */}
      <section>
        <h2 className="font-display mb-4 text-lg font-bold text-white">
          Worlds & Modes ({matchedModes.length})
        </h2>
        {matchedModes.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-white/50">
            No worlds match your filter. Try resetting the search or language filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matchedModes.map((mode, idx) => (
              <ModeCard
                key={`${mode.categoryId}/${mode.id}`}
                mode={mode}
                index={idx}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default SearchPage;
