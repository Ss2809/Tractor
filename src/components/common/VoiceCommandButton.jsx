import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, MicOff } from "lucide-react";
import { useMusic } from "../../context/useAppContexts";
import { MODES } from "../../config/modes";

function VoiceCommandButton() {
  const navigate = useNavigate();
  const {
    handlePlayPause,
    handleNext,
    handlePrevious,
    setIsPartyMode,
    setPlaybackNotice,
  } = useMusic();

  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const SpeechRecognition =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const processCommand = (rawText) => {
    const text = rawText.toLowerCase().trim();

    if (text.includes("pause") || text.includes("stop") || text.includes("play")) {
      handlePlayPause();
      setPlaybackNotice(`Voice: "${rawText}"`);
      return;
    }
    if (text.includes("next") || text.includes("skip")) {
      handleNext(false);
      setPlaybackNotice(`Voice: "${rawText}"`);
      return;
    }
    if (text.includes("previous") || text.includes("back")) {
      handlePrevious();
      setPlaybackNotice(`Voice: "${rawText}"`);
      return;
    }
    if (text.includes("party")) {
      setIsPartyMode(true);
      setPlaybackNotice("Voice: Party Mode enabled");
      return;
    }
    if (text.includes("home")) {
      navigate("/");
      return;
    }
    if (text.includes("search")) {
      const q = text.replace("search", "").trim();
      navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
      return;
    }
    if (text.includes("favourite") || text.includes("favorite") || text.includes("liked")) {
      navigate("/favourites");
      return;
    }

    const matchedMode = MODES.find(
      (m) =>
        text.includes(m.name.toLowerCase()) ||
        text.includes(m.id.replace("-", " "))
    );
    if (matchedMode) {
      navigate(`/${matchedMode.categoryId}/${matchedMode.id}`);
      setPlaybackNotice(`Voice: Opening ${matchedMode.name}`);
      return;
    }

    setPlaybackNotice(`Voice heard "${rawText}" — try "Tractor", "Lo-Fi", "Next", or "Party"`);
  };

  const toggleListen = () => {
    if (!SpeechRecognition) {
      setPlaybackNotice("Voice commands require a browser supporting Web Speech API (Chrome/Edge).");
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setPlaybackNotice("Voice capture cancelled or microphone permission denied.");
    };
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) processCommand(transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={toggleListen}
      title={
        SpeechRecognition
          ? "Voice Commands (e.g. 'Tractor', 'Next', 'Lo-Fi', 'Party')"
          : "Voice Commands unsupported in this browser"
      }
      aria-label="Voice command"
      className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition ${
        listening
          ? "border-rose-400/60 bg-rose-500/20 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.35)]"
          : "border-white/10 bg-white/[0.06] text-white/75 hover:border-white/25 hover:bg-white/10 hover:text-white"
      }`}
    >
      {listening ? <MicOff size={14} /> : <Mic size={14} />}
      {listening && (
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-rose-400" />
      )}
    </button>
  );
}

export default VoiceCommandButton;
