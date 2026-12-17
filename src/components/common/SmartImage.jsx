import { useState } from "react";
import { Music2 } from "lucide-react";

function SmartImage({ src, fallbackSrc = "/truck-bg.jpg", alt = "", className = "", ...props }) {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  if (failed && fallbackFailed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-white/40 ${className}`}
      >
        <Music2 size={20} />
      </div>
    );
  }

  return (
    <img
      src={failed ? fallbackSrc : src || fallbackSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (!failed && fallbackSrc && src !== fallbackSrc) {
          setFailed(true);
        } else {
          setFallbackFailed(true);
        }
      }}
      {...props}
    />
  );
}

export default SmartImage;
