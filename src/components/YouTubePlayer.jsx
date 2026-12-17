import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

let api;
function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!api) api = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      api = null;
      reject(new Error("YouTube unavailable"));
    };
    const timer = setTimeout(fail, 15000);
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timer);
      resolve(window.YT);
    };
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return api;
}

export default function YouTubePlayer({ initialPlaylistId, videoId, onReady, onStateChange, onError, onBlocked }) {
  const { pathname } = useLocation();
  const host = useRef(null);
  const callbacks = useRef({});
  const [attempt, retry] = useState(0);
  const [failed, setFailed] = useState(false);
  const [collapsed, collapse] = useState(null);
  const onMode = pathname.split("/").filter(Boolean).length === 2;
  const compact = collapsed?.path === pathname ? collapsed.value : !onMode;

  useEffect(() => {
    callbacks.current = { onReady, onStateChange, onError, onBlocked, initialPlaylistId, videoId };
  });

  useEffect(() => {
    const el = host.current;
    let disposed = false;
    let player;
    const timer = setTimeout(() => {
      if (!disposed) setFailed(true);
    }, 22000);
    loadApi().then(YT => {
      if (disposed) return;
      const target = document.createElement("div");
      el.replaceChildren(target);
      const { initialPlaylistId: list, videoId: id } = callbacks.current;
      player = new YT.Player(target, {
        width: "100%", height: "100%",
        ...(list ? {} : { videoId: id }),
        playerVars: {
          autoplay: 0, controls: 1, rel: 0, playsinline: 1,
          origin: window.location.origin,
          ...(list ? { listType: "playlist", list } : {}),
        },
        events: {
          onReady(event) {
            if (disposed) return;
            clearTimeout(timer);
            setFailed(false);
            callbacks.current.onReady(event.target);
          },
          onStateChange(event) { if (!disposed) callbacks.current.onStateChange(event); },
          onError(event) { if (!disposed) callbacks.current.onError(event); },
          onAutoplayBlocked() {
            if (!disposed) {
              collapse(null);
              callbacks.current.onBlocked();
            }
          },
        },
      });
    }).catch(() => { if (!disposed) setFailed(true); });
    return () => {
      disposed = true;
      clearTimeout(timer);
      player?.destroy?.();
      el.replaceChildren();
    };
  }, [attempt]);

  return (
    <aside className={`video-panel ${onMode ? "world" : "mini"} ${compact && !failed ? "compact" : ""}`}>
      <button className="rounded-full border border-white/20 bg-black/70 px-3 py-1 text-xs text-white"
        onClick={() => collapse({ path: pathname, value: !compact })} hidden={failed}>
        {compact ? "Show video" : "Hide video"}
      </button>
      <div ref={host} className="video-frame" hidden={failed} />
      {failed && <div role="alert" className="rounded-xl bg-black/85 p-3 text-center text-sm text-white">
        YouTube unavailable. Check your connection.
        <button className="ml-2 underline" onClick={() => { setFailed(false); retry(n => n + 1); }}>Retry</button>
      </div>}
    </aside>
  );
}
