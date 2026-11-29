import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";
import { music } from "../data/wedding";

const BackgroundMusic = forwardRef(function BackgroundMusic({ visible }, ref) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(music.enabled);

  useImperativeHandle(ref, () => ({
    play: () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Autoplay was refused (e.g. no user-gesture context) — the visible
          // control still lets the guest start it manually.
          setPlaying(false);
        });
    },
  }));

  if (!available) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="none"
        onError={() => setAvailable(false)}
      />
      {visible && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? `Pause ${music.title}` : `Play ${music.title}`}
            aria-pressed={playing}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-taupe/40 bg-ivory/90 text-mocha shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-terracotta hover:text-ivory"
          >
            {playing ? <Pause size={18} className="animate-pulse" /> : <Music size={18} />}
          </button>
        </div>
      )}
    </>
  );
});

export default BackgroundMusic;
