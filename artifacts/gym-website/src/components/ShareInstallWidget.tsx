import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Download, Copy, Check, X, Smartphone } from 'lucide-react';

const APP_URL   = 'https://ooooopp--bakihanma2026.replit.app';
const APP_TITLE = 'AESGYM Bolivia — Gimnasios en Santa Cruz';
const APP_TEXT  = '💪 Entrena con AESGYM Bolivia. 7 sucursales, los mejores atletas y planes desde 200 Bs. ¡Míralo aquí!';

// BeforeInstallPromptEvent (not in TS lib yet)
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;

export default function ShareInstallWidget() {
  const [open, setOpen]               = useState(false);
  const [canInstall, setCanInstall]   = useState(false);
  const [installed, setInstalled]     = useState(false);
  const [copied, setCopied]           = useState(false);
  const [installing, setInstalling]   = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e as BeforeInstallPromptEvent;
      setCanInstall(true);
    };
    window.addEventListener('beforeinstallprompt', handler);

    window.addEventListener('appinstalled', () => {
      setInstalled(true);
      setCanInstall(false);
    });

    // If already installed as standalone, mark installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalled(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  /* ── Share ── */
  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: APP_TITLE, text: APP_TEXT, url: APP_URL });
        setOpen(false);
        return;
      } catch {
        // fallthrough to clipboard
      }
    }
    // Clipboard fallback
    try {
      await navigator.clipboard.writeText(APP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // last resort: prompt
      window.prompt('Copia este enlace:', APP_URL);
    }
  }, []);

  /* ── Install ── */
  const handleInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    setInstalling(true);
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setInstalled(true);
        setCanInstall(false);
        setOpen(false);
      }
    } finally {
      setInstalling(false);
      deferredPrompt = null;
    }
  }, []);

  return (
    <>
      {/* ── Floating trigger button (desktop only) ─────────────── */}
      <motion.button
        className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-2 bg-primary text-white
                   px-4 py-2.5 rounded-full font-heading font-black text-[11px] tracking-widest uppercase
                   shadow-[0_0_20px_rgba(220,38,38,0.6)] hover:shadow-[0_0_32px_rgba(220,38,38,0.9)]
                   transition-shadow"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen(true)}
        aria-label="Compartir o instalar app"
      >
        <Share2 size={14} />
        Compartir App
      </motion.button>

      {/* ── Modal / Sheet ───────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed z-[91] bottom-0 left-0 right-0 md:bottom-auto md:top-1/2 md:left-1/2
                         md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-sm md:w-full
                         bg-[#0c0c0c] border border-white/10 rounded-t-3xl md:rounded-2xl
                         shadow-[0_-8px_48px_rgba(0,0,0,0.9)] overflow-hidden"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0,      opacity: 1 }}
              exit={{ y: '100%',    opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            >
              {/* Handle bar (mobile) */}
              <div className="md:hidden flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-white/20" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <img src="/logo-ae.webp" alt="AESGYM" className="w-9 h-9 object-contain rounded-lg" />
                  <div>
                    <p className="font-heading font-black text-white text-sm tracking-wide uppercase">AESGYM Bolivia</p>
                    <p className="text-white/40 text-[10px] tracking-wider">Tu gym, en tu bolsillo</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white p-1 transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Options */}
              <div className="p-4 flex flex-col gap-3">

                {/* Share */}
                <button
                  onClick={handleShare}
                  className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10
                             border border-white/8 transition-colors text-left"
                >
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 shrink-0">
                    {copied ? <Check size={18} className="text-green-400" /> : <Share2 size={18} className="text-primary" />}
                  </span>
                  <div>
                    <p className="text-white font-bold text-sm">{copied ? '¡Enlace copiado!' : 'Compartir por WhatsApp / Redes'}</p>
                    <p className="text-white/40 text-[11px] mt-0.5">Envía el link a tus amigos</p>
                  </div>
                </button>

                {/* Install */}
                {!installed && canInstall && (
                  <button
                    onClick={handleInstall}
                    disabled={installing}
                    className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl
                               bg-gradient-to-r from-primary/20 to-primary/10
                               border border-primary/30 hover:border-primary/60
                               transition-colors text-left disabled:opacity-60"
                  >
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/30 shrink-0">
                      <Download size={18} className="text-primary" />
                    </span>
                    <div>
                      <p className="text-white font-bold text-sm">{installing ? 'Instalando…' : 'Instalar App en tu celular'}</p>
                      <p className="text-white/40 text-[11px] mt-0.5">Acceso rápido desde la pantalla de inicio</p>
                    </div>
                  </button>
                )}

                {installed && (
                  <div className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl bg-green-900/20 border border-green-500/20">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500/20 shrink-0">
                      <Check size={18} className="text-green-400" />
                    </span>
                    <div>
                      <p className="text-white font-bold text-sm">App ya instalada</p>
                      <p className="text-white/40 text-[11px] mt-0.5">La tienes en tu pantalla de inicio ✓</p>
                    </div>
                  </div>
                )}

                {/* Android install hint when no beforeinstallprompt */}
                {!canInstall && !installed && (
                  <a
                    href={`intent://${APP_URL.replace('https://', '')}#Intent;scheme=https;package=com.android.chrome;end`}
                    className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 transition-colors text-left no-underline"
                  >
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 shrink-0">
                      <Smartphone size={18} className="text-white/60" />
                    </span>
                    <div>
                      <p className="text-white font-bold text-sm">Instalar en Android / Google</p>
                      <p className="text-white/40 text-[11px] mt-0.5 leading-relaxed">
                        Toca aquí → Chrome abrirá la app → <span className="text-white/70">3 puntos ⋮</span> → <span className="text-white/70">"Añadir a pantalla de inicio"</span>
                      </p>
                    </div>
                  </a>
                )}

                {/* URL preview */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/4 border border-white/6">
                  <Copy size={12} className="text-white/30 shrink-0" />
                  <p className="text-white/30 text-[10px] truncate font-mono">{APP_URL}</p>
                </div>
              </div>

              {/* safe-area bottom */}
              <div style={{ height: 'env(safe-area-inset-bottom)' }} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Expose open function for external triggers via custom event */}
      <OpenShareListener onOpen={() => setOpen(true)} />
    </>
  );
}

/* Listens for a custom 'open-share' event so MobileBottomBar can trigger it */
function OpenShareListener({ onOpen }: { onOpen: () => void }) {
  useEffect(() => {
    const handler = () => onOpen();
    window.addEventListener('open-share', handler);
    return () => window.removeEventListener('open-share', handler);
  }, [onOpen]);
  return null;
}

/* Helper used by MobileBottomBar */
export function triggerShare() {
  window.dispatchEvent(new Event('open-share'));
}
