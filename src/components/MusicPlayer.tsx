import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import { resolveAssetUrl } from '../utils/shopLogic';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;

    const tryPlay = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser blocked autoplay until user interacts
          setIsPlaying(false);
        });
    };

    tryPlay();

    const handleFirstInteraction = () => {
      if (!userPausedRef.current && audio.paused) {
        tryPlay();
      }
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <audio
        ref={audioRef}
        src={resolveAssetUrl(SHOP_INFO.bgmFile, import.meta.env.BASE_URL)}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className="inline-flex items-center justify-center sm:gap-2 min-w-[44px] min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-full bg-[#140A0B]/95 backdrop-blur-md border border-[#EF3B45]/60 text-white shadow-xl shadow-black/50 hover:bg-[#D61F29] transition-colors focus-visible:outline-2 focus-visible:outline-white"
      >
        {isPlaying ? (
          <div className="flex items-end gap-[3px] h-4 w-4 justify-center" aria-hidden="true">
            <span className="w-[3px] h-full bg-[#EF3B45] rounded-full eq-bar-1" />
            <span className="w-[3px] h-full bg-white rounded-full eq-bar-2" />
            <span className="w-[3px] h-full bg-[#EF3B45] rounded-full eq-bar-3" />
          </div>
        ) : (
          <VolumeX className="w-4 h-4 text-white/85" aria-hidden="true" />
        )}

        <span className="text-xs font-semibold whitespace-nowrap hidden sm:inline">
          {isPlaying ? 'Music On' : 'Music'}
        </span>
        {isPlaying && <Volume2 className="w-3.5 h-3.5 text-white/80 hidden sm:inline" aria-hidden="true" />}
      </button>
    </div>
  );
}
