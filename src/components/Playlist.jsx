import { useMemo, useState } from "react";
import { Play, Search, X } from "lucide-react";
import SmartImage from "./common/SmartImage";

function Playlist({ songs = [], currentIndex, onSelect, onClose }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return songs
      .map((song, idx) => ({ song, idx }))
      .filter(({ song }) =>
        q
          ? song.title?.toLowerCase().includes(q) ||
            song.channel?.toLowerCase().includes(q)
          : true
      );
  }, [songs, query]);

  return (
    <div className="w-[340px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f1b]/95 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/60">
            QUEUE ({songs.length})
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close queue"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
        >
          <X size={14} />
        </button>
      </div>

      <div className="px-3 pb-2">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
          <Search size={13} className="text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter queue..."
            className="w-full bg-transparent text-xs text-white placeholder:text-white/35 focus:outline-none"
          />
        </div>
      </div>

      <div className="max-h-[min(300px,45dvh)] overflow-y-auto px-2 pb-2">
        {filtered.length === 0 ? (
          <p className="py-6 text-center text-xs text-white/45">No matching tracks</p>
        ) : (
          filtered.map(({ song, idx }) => {
            const active = idx === currentIndex;
            return (
              <button
                key={`${song.id}_${idx}`}
                type="button"
                onClick={() => onSelect(idx)}
                className={`group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition ${
                  active ? "bg-white/15" : "hover:bg-white/[0.06]"
                }`}
              >
                <div className="relative shrink-0">
                  <SmartImage
                    src={song.thumbnail}
                    fallbackSrc="/music-icon.png"
                    alt={song.title}
                    className={`h-10 w-10 rounded-lg object-cover ${
                      active ? "ring-1 ring-white/40" : ""
                    }`}
                  />
                  {active && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40">
                      <Play size={12} fill="white" className="text-white" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-xs font-semibold ${
                      active ? "text-white" : "text-white/80"
                    }`}
                  >
                    {song.title}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-white/45">
                    {song.channel}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Playlist;
