/**
 * AudioPlayer — singleton de audio para todo el sitio.
 *
 * Estrategia:
 *  - El objeto Audio se crea UNA SOLA VEZ a nivel de módulo (fuera de React).
 *    Esto garantiza que la música no se reinicie al navegar entre páginas y que
 *    no existan instancias duplicadas aunque el componente se monte varias veces.
 *  - Nunca se intenta reproducir automáticamente: los navegadores modernos
 *    (Chrome 66+, Safari 17+, Firefox) bloquean el autoplay con sonido.
 *  - La reproducción se inicia en la primera interacción real del usuario
 *    (click, touchstart o keydown).
 *  - Si el navegador rechaza el play() en ese momento, los listeners se
 *    re-registran para el próximo intento.
 *  - Los errores de carga (404, CORS, codec) se capturan y se loguean.
 */

import { useEffect } from 'react';

// ─── Resolución de la ruta del archivo ────────────────────────────────────
// BASE_URL es reemplazado por Vite en tiempo de compilación.
// Para previewPath "/" queda "", por lo que la ruta resultante es /music/background.mp3
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const AUDIO_SRC = `${BASE}/music/background.mp3`;

// ─── Estado del singleton ─────────────────────────────────────────────────
let audio: HTMLAudioElement | null = null;
let isPlaying = false;
let listenersAttached = false;

// ─── Fábrica del singleton ────────────────────────────────────────────────
function getAudio(): HTMLAudioElement {
  if (audio) return audio;

  audio = new Audio(AUDIO_SRC);
  audio.volume = 0.18;
  audio.loop = true;
  audio.preload = 'auto';

  // ── Eventos de ciclo de vida ──────────────────────────────────────────
  audio.addEventListener('loadstart', () => {
    console.log(`[AudioPlayer] 🔄 Iniciando carga del archivo: ${AUDIO_SRC}`);
  });

  audio.addEventListener('canplay', () => {
    console.log('[AudioPlayer] ✅ Audio listo para reproducirse (canplay).');
  });

  audio.addEventListener('canplaythrough', () => {
    console.log('[AudioPlayer] ✅ Buffer completo — reproducción sin interrupciones garantizada.');
  });

  audio.addEventListener('playing', () => {
    console.log('[AudioPlayer] ▶️  Música reproduciéndose.');
  });

  audio.addEventListener('pause', () => {
    if (!audio?.ended) {
      console.log('[AudioPlayer] ⏸  Audio pausado.');
    }
  });

  audio.addEventListener('ended', () => {
    // No debería dispararse con loop=true, pero por si acaso:
    console.log('[AudioPlayer] 🔁 Audio terminado — recomenzando (loop).');
  });

  audio.addEventListener('error', () => {
    const err = audio?.error;
    const codes: Record<number, string> = {
      1: 'MEDIA_ERR_ABORTED — carga cancelada por el usuario',
      2: 'MEDIA_ERR_NETWORK — error de red al descargar el archivo',
      3: 'MEDIA_ERR_DECODE — el navegador no pudo decodificar el audio',
      4: 'MEDIA_ERR_SRC_NOT_SUPPORTED — formato no soportado o ruta incorrecta (posible 404)',
    };
    const msg = err ? (codes[err.code] ?? `Código desconocido: ${err.code}`) : 'Error desconocido';
    console.error(`[AudioPlayer] ❌ Error de audio: ${msg}`);
    console.error('[AudioPlayer]    URL intentada:', AUDIO_SRC);
  });

  console.log('[AudioPlayer] 🎵 Instancia de audio creada. Esperando interacción del usuario…');
  return audio;
}

// ─── Lógica de reproducción ───────────────────────────────────────────────
function tryPlay(): void {
  const a = getAudio();
  if (isPlaying) return;

  a.play()
    .then(() => {
      isPlaying = true;
      console.log('[AudioPlayer] 🎶 Reproducción iniciada correctamente.');
    })
    .catch((err: Error) => {
      isPlaying = false;
      console.warn(
        '[AudioPlayer] ⚠️  El navegador bloqueó la reproducción:',
        err.message,
        '— Se reintentará en la próxima interacción del usuario.',
      );
      // Re-registrar para el siguiente intento
      attachListeners();
    });
}

// ─── Listeners de interacción ─────────────────────────────────────────────
const EVENTS = ['click', 'touchstart', 'keydown'] as const;

function onInteraction(): void {
  if (isPlaying) {
    detachListeners();
    return;
  }
  console.log('[AudioPlayer] 👆 Interacción detectada — intentando iniciar música…');
  detachListeners();
  tryPlay();
}

function attachListeners(): void {
  if (listenersAttached) return;
  listenersAttached = true;
  EVENTS.forEach(ev => document.addEventListener(ev, onInteraction));
  console.log('[AudioPlayer] 👂 Escuchando interacción del usuario (click / touch / teclado)…');
}

function detachListeners(): void {
  if (!listenersAttached) return;
  listenersAttached = false;
  EVENTS.forEach(ev => document.removeEventListener(ev, onInteraction));
}

// ─── Componente React ─────────────────────────────────────────────────────
// No renderiza nada en el DOM — todo el trabajo ocurre fuera de React.
// Se monta una vez en App.tsx y permanece activo mientras la app esté abierta.
export default function AudioPlayer(): null {
  useEffect(() => {
    // Iniciar la precarga del archivo inmediatamente (sin reproducir)
    getAudio();

    // Si ya está reproduciéndose (navegación de vuelta), no hacer nada más.
    if (!isPlaying) {
      attachListeners();
    }

    // Sin cleanup: mantenemos el audio y los listeners vivos entre rutas.
    // Si el componente se desmonta y se vuelve a montar, el singleton ya existe.
  }, []);

  return null;
}
