import { useEffect, useRef, useState } from "react";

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
  const host = useRef(null);
  const callbacks = useRef({});
  const [attempt, retry] = useState(0);
  const [failed, setFailed] = useState(false);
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
          autoplay: 0, controls: 0, rel: 0, playsinline: 1,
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
    <>
      <div ref={host} hidden aria-hidden="true" />
      {failed && <div role="alert" className="fixed bottom-40 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-xl bg-black/85 p-3 text-center text-sm text-white">
        YouTube unavailable. Check your connection.
        <button className="ml-2 underline" onClick={() => { setFailed(false); retry(n => n + 1); }}>Retry</button>
      </div>}
    </>
  );
}
