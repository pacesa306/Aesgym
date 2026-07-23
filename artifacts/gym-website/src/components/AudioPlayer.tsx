import React, { useRef, useEffect } from 'react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
    audio.loop = true;

    const handleScroll = () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      }
    };

    window.addEventListener('scroll', handleScroll, { once: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return <audio ref={audioRef} src={`${base}/music/background.mp3`} preload="auto" />;
}
