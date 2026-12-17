import { useState } from "react";
import { Heart, ListPlus, Play } from "lucide-react";
import SmartImage from "../common/SmartImage";
import { useMusic } from "../../context/useAppContexts";

function TrackRow({ track, index, isActive, onPlay, accentColor = "#10b981" }) {
  const {
    isPlaying,
    isFavourite,
    toggleFavourite,
    customPlaylists,
    addTrackToCustomPlaylist,
    setPlaybackNotice,
  } = useMusic();

  const [menuOpen, setMenuOpen] = useState(false);
  const liked = isFavourite(track.id);

  return (
    <div
      className={`group relative flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition ${
        isActive
          ? "border-white/25 bg-white/[0.12]"
          : "border-white/[0.06] bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.07]"
      }`}
    >
      <button
        type="button"
        onClick={onPlay}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <span className="w-5 shrink-0 text-center text-xs font-semibold text-white/40">
          {index + 1}
        </span>

        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
          <SmartImage
            src={track.thumbnail}
            fallbackSrc="/music-icon.png"
            alt={track.title}
            className="h-full w-full object-cover"
          />
          <div
            className={`absolute inset-0 flex items-center justify-center bg-black/45 transition ${
              isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            <Play
              size={14}
              fill="white"
              className="text-white"
              style={isActive && isPlaying ? { color: accentColor } : undefined}
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`truncate text-sm font-semibold ${
              isActive ? "text-white" : "text-white/90"
            }`}
            style={isActive ? { color: accentColor } : undefined}
          >
            {track.title}
          </p>
          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-white/50">
            <span className="truncate">{track.channel}</span>
            {track.language && (
              <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/70">
                {track.language}
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => toggleFavourite(track)}
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
            liked
              ? "bg-rose-500/20 text-rose-400"
              : "text-white/45 hover:bg-white/10 hover:text-white"
          }`}
        >
          <Heart size={15} fill={liked ? "currentColor" : "none"} />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Add to custom playlist"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition hover:bg-white/10 hover:text-white"
          >
            <ListPlus size={15} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-30 mt-1 w-48 rounded-xl border border-white/15 bg-[#0d1220] p-1.5 shadow-2xl">
              <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
                Add to Playlist
              </p>
              {customPlaylists.length === 0 ? (
                <p className="px-2 py-1.5 text-[11px] text-white/55">
                  Create a playlist in Favourites first.
                </p>
              ) : (
                customPlaylists.map((pl) => (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => {
                      addTrackToCustomPlaylist(pl.id, track);
                      setMenuOpen(false);
                      setPlaybackNotice(`Added to "${pl.name}"`);
                    }}
                    className="block w-full truncate rounded-lg px-2 py-1.5 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    + {pl.name}
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TrackRow;
