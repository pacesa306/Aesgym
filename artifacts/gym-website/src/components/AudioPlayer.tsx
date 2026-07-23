import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.25);
  const [showSlider, setShowSlider] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.loop = true;
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      await audio.play();
      setPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-2">
      {/* Volume slider */}
      {showSlider && (
        <div className="bg-black/80 border border-white/10 backdrop-blur-md rounded-sm px-3 py-2 flex items-center gap-2">
          <span className="text-gray-500 text-[10px] uppercase tracking-wider">Vol</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
            className="w-20 accent-primary h-1 cursor-pointer"
          />
        </div>
      )}

      {/* Main button */}
      <div className="flex items-center gap-2">
        {playing && (
          <button
            onClick={() => setShowSlider(v => !v)}
            className="w-8 h-8 rounded-full bg-black/70 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary transition-colors"
            title="Volumen"
          >
            <Volume2 size={14} />
          </button>
        )}
        <button
          onClick={toggle}
          title={playing ? 'Pausar música' : 'Reproducir música'}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
            playing
              ? 'bg-primary border-primary text-black shadow-[0_0_14px_rgba(220,38,38,0.5)]'
              : 'bg-black/70 border-white/15 text-gray-400 hover:border-primary hover:text-primary'
          }`}
        >
          {playing ? (
            /* Equalizer bars animation */
            <span className="flex items-end gap-[3px] h-4">
              {[1, 2, 3].map(i => (
                <span
                  key={i}
                  className="w-[3px] bg-black rounded-full"
                  style={{
                    animation: `eq-bar ${0.5 + i * 0.15}s ease-in-out infinite alternate`,
                    height: `${8 + i * 4}px`,
                  }}
                />
              ))}
            </span>
          ) : (
            <VolumeX size={18} />
          )}
        </button>
      </div>

      <audio ref={audioRef} src="/music/background.mp3" preload="none" />
    </div>
  );
}
