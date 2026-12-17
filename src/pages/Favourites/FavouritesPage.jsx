import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Heart, History, ListMusic, Play, Plus, Trash2 } from "lucide-react";
import { useMusic } from "../../context/useAppContexts";
import TrackRow from "../../components/music/TrackRow";

function FavouritesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "favourites";
  const [newPlaylistName, setNewPlaylistName] = useState("");

  const {
    favourites,
    recentlyPlayed,
    customPlaylists,
    currentSong,
    playTrackList,
    createCustomPlaylist,
    removeTrackFromCustomPlaylist,
    deleteCustomPlaylist,
    clearRecentlyPlayed,
  } = useMusic();

  const switchTab = (tab) => {
    setSearchParams(tab === "favourites" ? {} : { tab });
  };

  const handleCreatePlaylist = (e) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    createCustomPlaylist(newPlaylistName);
    setNewPlaylistName("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-36 pt-8 sm:px-6 md:pb-28">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-white">
            Your Library
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Saved favourites, listening history, and your custom BEATVERSE playlists.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => switchTab("favourites")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
              activeTab === "favourites"
                ? "border-white bg-white text-slate-950"
                : "border-white/15 bg-white/[0.05] text-white/75 hover:text-white"
            }`}
          >
            <Heart size={14} />
            Liked ({favourites.length})
          </button>

          <button
            type="button"
            onClick={() => switchTab("recent")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
              activeTab === "recent"
                ? "border-white bg-white text-slate-950"
                : "border-white/15 bg-white/[0.05] text-white/75 hover:text-white"
            }`}
          >
            <History size={14} />
            Recently Played ({recentlyPlayed.length})
          </button>

          <button
            type="button"
            onClick={() => switchTab("playlists")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
              activeTab === "playlists"
                ? "border-white bg-white text-slate-950"
                : "border-white/15 bg-white/[0.05] text-white/75 hover:text-white"
            }`}
          >
            <ListMusic size={14} />
            Custom Playlists ({customPlaylists.length})
          </button>
        </div>
      </div>

      {/* LIKED SONGS */}
      {activeTab === "favourites" && (
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          {favourites.length === 0 ? (
            <div className="py-12 text-center">
              <Heart size={32} className="mx-auto mb-3 text-rose-400/50" />
              <p className="text-sm font-semibold text-white/80">
                No liked songs yet
              </p>
              <p className="mt-1 text-xs text-white/50">
                Tap the heart icon on any track or in the bottom player to save it here.
              </p>
              <Link
                to="/vehicle/tractor"
                className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-950"
              >
                Explore Tractor Mode
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-white/50">
                  {favourites.length} Liked Tracks
                </p>
                <button
                  type="button"
                  onClick={() =>
                    playTrackList(favourites, 0, {
                      categoryId: "romantic",
                      modeId: "love-songs",
                      label: "Liked Songs",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-4 py-1.5 text-xs font-bold text-white"
                >
                  <Play size={13} fill="currentColor" />
                  Play All
                </button>
              </div>
              <div className="space-y-2">
                {favourites.map((track, idx) => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    index={idx}
                    accentColor="#f43f5e"
                    isActive={currentSong?.id === track.id}
                    onPlay={() =>
                      playTrackList(favourites, idx, {
                        categoryId: track.categoryId || "romantic",
                        modeId: track.modeId || "love-songs",
                        label: "Liked Songs",
                      })
                    }
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* RECENTLY PLAYED */}
      {activeTab === "recent" && (
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          {recentlyPlayed.length === 0 ? (
            <div className="py-12 text-center">
              <History size={32} className="mx-auto mb-3 text-sky-400/50" />
              <p className="text-sm font-semibold text-white/80">
                No listening history yet
              </p>
              <p className="mt-1 text-xs text-white/50">
                Tracks you play across any BEATVERSE world appear here automatically.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-white/50">
                  Last {recentlyPlayed.length} Played
                </p>
                <button
                  type="button"
                  onClick={clearRecentlyPlayed}
                  className="text-xs font-semibold text-white/50 hover:text-rose-300"
                >
                  Clear History
                </button>
              </div>
              <div className="space-y-2">
                {recentlyPlayed.map((track, idx) => (
                  <TrackRow
                    key={`${track.id}_${idx}`}
                    track={track}
                    index={idx}
                    accentColor="#0ea5e9"
                    isActive={currentSong?.id === track.id}
                    onPlay={() =>
                      playTrackList(recentlyPlayed, idx, {
                        categoryId: track.categoryId || "vehicle",
                        modeId: track.modeId || "tractor",
                        label: "Recently Played",
                      })
                    }
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* CUSTOM PLAYLISTS */}
      {activeTab === "playlists" && (
        <section className="space-y-6">
          <form
            onSubmit={handleCreatePlaylist}
            className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:flex-row"
          >
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="New playlist name (e.g. Highway Night Mix)..."
              className="flex-1 rounded-2xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white/35 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-white/90"
            >
              <Plus size={15} />
              Create Playlist
            </button>
          </form>

          {customPlaylists.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] py-12 text-center">
              <ListMusic size={32} className="mx-auto mb-3 text-purple-400/50" />
              <p className="text-sm font-semibold text-white/80">
                No custom playlists yet
              </p>
              <p className="mt-1 text-xs text-white/50">
                Create one above, then use the + icon on any song to add tracks.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {customPlaylists.map((pl) => (
                <div
                  key={pl.id}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pl.name}
                      </h3>
                      <p className="text-xs text-white/50">
                        {pl.tracks.length} tracks
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {pl.tracks.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            playTrackList(pl.tracks, 0, {
                              categoryId: "dj",
                              modeId: "bollywood-dj",
                              label: pl.name,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-950"
                        >
                          <Play size={12} fill="currentColor" />
                          Play
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteCustomPlaylist(pl.id)}
                        aria-label={`Delete ${pl.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-white/45 hover:bg-rose-500/20 hover:text-rose-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {pl.tracks.length === 0 ? (
                    <p className="text-xs text-white/45">
                      Empty playlist — add songs from any mode using the + icon.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {pl.tracks.map((track, idx) => (
                        <div key={track.id} className="flex items-center gap-2">
                          <div className="min-w-0 flex-1">
                            <TrackRow
                              track={track}
                              index={idx}
                              isActive={currentSong?.id === track.id}
                              onPlay={() =>
                                playTrackList(pl.tracks, idx, {
                                  categoryId: track.categoryId || "dj",
                                  modeId: track.modeId || "bollywood-dj",
                                  label: pl.name,
                                })
                              }
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeTrackFromCustomPlaylist(pl.id, track.id)
                            }
                            className="rounded-full px-2.5 py-1 text-[11px] text-white/45 hover:bg-white/10 hover:text-rose-300"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default FavouritesPage;
