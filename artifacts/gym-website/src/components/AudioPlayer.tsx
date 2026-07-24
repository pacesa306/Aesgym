/**
 * AudioPlayer — singleton de audio para todo el sitio.
 *
 * Cadena de optimización para latencia cero:
 *  1. index.html tiene <link rel="preload" as="audio"> — el navegador descarga
 *     el MP3 con máxima prioridad antes de que React siquiera arranque.
 *  2. El objeto Audio se crea a nivel de módulo (no en useEffect) y llama
 *     audio.load() para confirmar la descarga desde el caché del preload.
 *  3. La primera interacción del usuario (click / touch / teclado) dispara
 *     play() sobre un buffer ya completo → latencia prácticamente nula.
 *  4. Si el navegador rechaza play(), los listeners se re-registran para el
 *     siguiente intento (retry automático indefinido).
 */

import { useEffect } from 'react';

// ─── Ruta del archivo ─────────────────────────────────────────────────────
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const AUDIO_SRC = `${BASE}/music/background.mp3`;

// ─── Singleton creado al parsear el módulo ────────────────────────────────
const audio = new Audio(AUDIO_SRC);
audio.volume = 0.18;
audio.loop   = true;
// Llama load() explícitamente para que el navegador empiece a leer desde
// el caché del <link rel="preload"> inmediatamente.
audio.load();

audio.addEventListener('canplay',        () => console.log('[AudioPlayer] ✅ Listo para reproducirse.'));
audio.addEventListener('canplaythrough', () => console.log('[AudioPlayer] ✅ Buffer completo.'));
audio.addEventListener('playing',        () => console.log('[AudioPlayer] ▶️  Reproduciendo.'));
audio.addEventListener('error', () => {
  const codes: Record<number, string> = {
    1: 'MEDIA_ERR_ABORTED',
    2: 'MEDIA_ERR_NETWORK',
    3: 'MEDIA_ERR_DECODE',
    4: 'MEDIA_ERR_SRC_NOT_SUPPORTED (posible 404 o ruta incorrecta)',
  };
  const code = audio.error?.code ?? 0;
  console.error(`[AudioPlayer] ❌ ${codes[code] ?? 'Error desconocido'} — src: ${AUDIO_SRC}`);
});

console.log('[AudioPlayer] 🎵 Descarga iniciada. Esperando primera interacción…');

// ─── Estado ───────────────────────────────────────────────────────────────
let isPlaying        = false;
let listenersAttached = false;

// ─── Reproducción ─────────────────────────────────────────────────────────
function tryPlay(): void {
  if (isPlaying) return;
  audio.play()
    .then(() => {
      isPlaying = true;
      console.log('[AudioPlayer] 🎶 Música iniciada.');
    })
    .catch((err: Error) => {
      console.warn('[AudioPlayer] ⚠️  Bloqueado por el navegador, reintentando en la próxima interacción.', err.message);
      attachListeners();
    });
}

// ─── Listeners ────────────────────────────────────────────────────────────
const EVENTS = ['click', 'touchstart', 'keydown'] as const;

function onInteraction(): void {
  detachListeners();
  tryPlay();
}

function attachListeners(): void {
  if (listenersAttached) return;
  listenersAttached = true;
  EVENTS.forEach(ev => document.addEventListener(ev, onInteraction));
}

function detachListeners(): void {
  if (!listenersAttached) return;
  listenersAttached = false;
  EVENTS.forEach(ev => document.removeEventListener(ev, onInteraction));
}

// ─── Componente React (sin DOM) ───────────────────────────────────────────
export default function AudioPlayer(): null {
  useEffect(() => {
    if (!isPlaying) attachListeners();
  }, []);
  return null;
}
