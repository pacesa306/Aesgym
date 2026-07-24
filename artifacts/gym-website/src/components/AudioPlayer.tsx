import React, { useRef, useEffect } from 'react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
    audio.loop = true;

    // Try to play immediately (works if browser allows autoplay)
    audio.play().catch(() => {
      // Browser blocked autoplay — play on first user interaction
      const unlock = () => {
        audio.play().catch(() => {});
        window.removeEventListener('touchstart', unlock);
        window.removeEventListener('click', unlock);
        window.removeEventListener('scroll', unlock);
      };
      window.addEventListener('touchstart', unlock, { once: true });
      window.addEventListener('click', unlock, { once: true });
      window.addEventListener('scroll', unlock, { once: true });
    });
  }, []);

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return <audio ref={audioRef} src={`${base}/music/background.mp3`} preload="auto" />;
}
