import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ArrowRight, Gift, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { Link } from 'wouter';
import StatsCounter from '@/components/StatsCounter';

const quienesSomosImages = [
  { src: "/quienes-somos/qs.webp", label: "¿Quiénes Somos?" },
  { src: "/quienes-somos/mision.webp", label: "Misión" },
  { src: "/quienes-somos/vision.webp", label: "Visión" },
];

const heroVideos = [
  "/hero-video-2.mp4",
  "/hero-video-1.mp4",
  "/hero-video-3.mp4",
];

export default function HomePage() {
  const [qsLightbox, setQsLightbox] = useState<number | null>(null);
  const qsTouchStartX = useRef<number>(0);
  const [imgLightbox, setImgLightbox] = useState<string | null>(null);
  const [heroVideo, setHeroVideo] = useState(0);

  // Cerrar imgLightbox con Escape
  useEffect(() => {
    if (!imgLightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setImgLightbox(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imgLightbox]);

  // Cerrar con Escape, navegar con flechas
  useEffect(() => {
    if (qsLightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQsLightbox(null);
      if (e.key === 'ArrowLeft')  setQsLightbox(i => i !== null ? (i - 1 + quienesSomosImages.length) % quienesSomosImages.length : null);
      if (e.key === 'ArrowRight') setQsLightbox(i => i !== null ? (i + 1) % quienesSomosImages.length : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [qsLightbox]);

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── HERO PRINCIPAL ─────────────────────────────── */}
      <section className="relative isolate min-h-[calc(100svh-5.5rem)] overflow-hidden border-b border-white/10 bg-black">
        <video
          key={heroVideos[heroVideo]}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75 mix-blend-screen md:opacity-95 md:mix-blend-normal md:object-[center_38%]"
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster="/hero-video-poster.webp"
          src={heroVideos[heroVideo]}
          onEnded={() => setHeroVideo((current) => (current + 1) % heroVideos.length)}
          aria-hidden="true"
        />

        {/* Keep the footage dramatic without losing legibility. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.18)_38%,rgba(0,0,0,0.82)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_38%,rgba(220,38,38,0.18),transparent_36%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/55 to-transparent" />

        <div className="relative z-10 flex min-h-[calc(100svh-5.5rem)] flex-col justify-between px-6 pb-9 pt-10 md:px-16 md:pb-14 md:pt-16">
          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/75 md:text-xs">
            <span className="h-px w-10 bg-primary shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
            <span>Santa Cruz de la Sierra · Bolivia</span>
          </div>

          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mb-4 font-heading text-xs font-black uppercase tracking-[0.34em] text-primary drop-shadow-[0_0_12px_rgba(220,38,38,0.75)] md:text-sm"
            >
              Bodybuilding Training Center
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="max-w-4xl font-heading text-[clamp(2.7rem,9vw,7.8rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
            >
              Tu mejor versión
              <span className="mt-2 block text-primary drop-shadow-[0_0_22px_rgba(220,38,38,0.45)]">se entrena.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.6 }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 md:text-lg"
            >
              Equipamiento, comunidad y disciplina para construir resultados que se notan.
              Entrena en AESGYM, donde cada repetición cuenta.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.56, duration: 0.6 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/sucursales"
                className="group inline-flex items-center justify-center gap-3 bg-primary px-7 py-4 font-heading text-xs font-black uppercase tracking-[0.16em] text-white shadow-[0_0_22px_rgba(220,38,38,0.35)] transition-all hover:bg-red-500 hover:shadow-[0_0_32px_rgba(220,38,38,0.58)]"
              >
                Inscríbete ahora
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/sucursales"
                className="inline-flex items-center justify-center gap-3 border border-white/45 bg-black/35 px-7 py-4 font-heading text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-black"
              >
                Ver sucursales
                <span className="text-primary">07</span>
              </Link>
            </motion.div>
          </div>

          <div className="mt-10 flex items-end justify-between gap-5 border-t border-white/20 pt-5">
            <div className="flex gap-6 md:gap-10">
              <div>
                <p className="font-heading text-xl font-black text-white md:text-3xl">07</p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/55 md:text-[10px]">Sucursales</p>
              </div>
              <div>
                <p className="font-heading text-xl font-black text-white md:text-3xl">24/7</p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/55 md:text-[10px]">Entrena sin excusas</p>
              </div>
            </div>
            <div className="hidden items-center gap-3 text-right text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 sm:flex">
              <span>Desliza para conocer AESGYM</span>
              <span className="h-8 w-px bg-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox — ¿Quiénes somos? images */}
      <AnimatePresence>
        {qsLightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setQsLightbox(null)}
            onTouchStart={(e) => { qsTouchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - qsTouchStartX.current;
              if (Math.abs(dx) > 50)
                setQsLightbox(i => i !== null
                  ? (dx < 0 ? (i + 1) % quienesSomosImages.length : (i - 1 + quienesSomosImages.length) % quienesSomosImages.length)
                  : null);
            }}
          >
            <button
              className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10"
              onClick={() => setQsLightbox(null)}
              aria-label="Cerrar"
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); setQsLightbox(i => i !== null ? (i - 1 + quienesSomosImages.length) % quienesSomosImages.length : null); }}
              aria-label="Anterior"
            >
              <ChevronLeft size={40} />
            </button>
            <motion.img
              key={qsLightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={quienesSomosImages[qsLightbox].src}
              alt={quienesSomosImages[qsLightbox].label}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-sm"
              onClick={e => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); setQsLightbox(i => i !== null ? (i + 1) % quienesSomosImages.length : null); }}
              aria-label="Siguiente"
            >
              <ChevronRight size={40} />
            </button>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-gray-400 text-sm tracking-wider">
              {quienesSomosImages[qsLightbox].label}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ¿Quiénes somos? */}
      <section id="quienes-somos" className="pt-10 md:pt-28">
        <div className="container mx-auto px-6 md:px-16 pb-4 md:pb-16">
          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-4 drop-shadow-[0_0_8px_var(--color-primary)]">
              AESGYM 🇧🇴 · Bodybuilding Training Center
            </p>

            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.25)]">
              ¿QUIÉNES <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">SOMOS?</span>
            </h2>

            {/* Quiénes somos */}
            <div className="mb-6">
              <p className="text-white text-base md:text-lg leading-relaxed font-medium drop-shadow-[0_1px_4px_rgba(255,255,255,0.2)]">
                Somos una cadena de gimnasios apasionada por el fisicoculturismo y el bienestar físico y mental.
              </p>
            </div>

            {/* Misión */}
            <div className="mb-5 relative pl-5 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-primary before:to-primary/30 before:shadow-[0_0_10px_var(--color-primary)]">
              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_20px_rgba(255,255,255,0.04)]">
                <h3 className="text-primary font-heading font-black text-xs tracking-[0.3em] uppercase mb-2 drop-shadow-[0_0_6px_var(--color-primary)]">
                  Misión
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  Potenciar la transformación física y mental de nuestros clientes, ofreciendo un espacio inclusivo donde fisiculturistas y aficionados por igual encuentren apoyo, conocimiento y comodidad.
                  Nos comprometemos a proporcionar instalaciones de calidad, asesoramiento experto y accesibilidad económica, fomentando un estilo de vida activo para todos.
                </p>
              </div>
            </div>

            {/* Visión */}
            <div className="relative pl-5 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-white before:to-white/20 before:shadow-[0_0_10px_rgba(255,255,255,0.5)]">
              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.10),0_0_20px_rgba(255,255,255,0.05)]">
                <h3 className="text-white font-heading font-black text-xs tracking-[0.3em] uppercase mb-2 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
                  Visión
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  Ser la referencia líder mundial en fisiculturismo y fitness, reconocidos por nuestra pasión, disciplina y excelencia en formar atletas y amantes del fitness.
                  Aspiramos a destacar en el Mr. Olympia y ser el punto de encuentro favorito de la comunidad del culturismo y la actividad física.
                  Inspiramos a personas de todos los niveles a explorar su potencial físico y alcanzar sus metas.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Images — full width, edge to edge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 w-full"
        >
          {quienesSomosImages.map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative overflow-hidden bg-zinc-900 group cursor-pointer"
              onClick={() => setQsLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/90 transition-colors duration-300" />
              <span className="absolute bottom-3 left-2 right-2 text-sm font-bold text-white tracking-wider uppercase text-center leading-tight">
                {img.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <div className="container mx-auto px-6 md:px-16">

          {/* Arrow CTA → Sucursales */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-12 md:mt-20"
          >
            <motion.div
              animate={{
                scale: [1, 1.12, 1, 1.08, 1],
              }}
              transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut', repeatDelay: 0.6 }}
              style={{ display: 'inline-block', transformOrigin: 'center' }}
            >
            <Link
              href="/sucursales"
              className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-red-800 hover:border-red-600 rounded-full px-5 py-3 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shrink-0 shadow-[0_0_12px_rgba(255,255,255,0.1)]">
                <img
                  src="/aesgym-logo-tiktok.webp"
                  alt="AESGYM Bodybuilding"
                  loading="lazy"
                  className="w-full scale-[1.6] object-cover"
                  style={{ objectPosition: '50% 38%' }}
                />
              </div>

              <span className="text-sm font-bold uppercase tracking-widest text-white group-hover:text-primary transition-colors duration-300 whitespace-nowrap">
                Nuestras Sucursales
              </span>

              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.3, ease: "easeInOut" }}
              >
                <ArrowRight size={20} className="text-primary" />
              </motion.div>
            </Link>
            </motion.div>
          </motion.div>

          {/* Collage sucursales */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-10"
          >
            <Link href="/sucursales">
              <div className="relative overflow-hidden rounded-xl border border-white/65 shadow-[0_0_24px_rgba(255,255,255,0.45)] cursor-pointer group">
                <img
                  src="/sucursales-collage.webp"
                  alt="AESGYM Sucursales"
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── STATS COUNTER ─────────────────────────── */}
      <StatsCounter />

      {/* Lightbox general — nutricionista, cumpleañero, etc. */}
      <AnimatePresence>
        {imgLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/98 flex items-center justify-center"
            onClick={() => setImgLightbox(null)}
          >
            <button className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10" onClick={() => setImgLightbox(null)} aria-label="Cerrar">
              <X size={32} />
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={imgLightbox}
              alt="Zoom"
              className="max-h-[92vh] max-w-[92vw] object-contain rounded-sm"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PROMOCIÓN CUMPLEAÑERO ─────────────────────────── */}
      <section id="promociones" className="pt-4 pb-20 md:pt-16 md:pb-36">
        <div className="container mx-auto px-6 md:px-16">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-16"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              AESGYM · Válido en las 7 sucursales
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]">
              PLAN <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">CUMPLEAÑERO</span>
            </h2>
            <p className="text-white/60 text-sm mt-3 max-w-xl">
              Celebra tu cumpleaños entrenando. Tu mejor regalo eres tú.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-start">

            {/* Left — flyer + video */}
            <div className="flex flex-col gap-4">
              {/* Flyer */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-xl border border-primary/40 shadow-[0_0_28px_rgba(220,38,38,0.35)] cursor-zoom-in group"
                onClick={() => setImgLightbox("/promos/cumpleanero-flyer.webp")}
              >
                <img
                  src="/promos/cumpleanero-flyer.webp"
                  alt="Celebra tu Cumpleaños en AESGYM"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
              </motion.div>

              {/* Video promo */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-[0_0_20px_rgba(220,38,38,0.15)]"
              >
                <div className="relative pl-4 pr-4 pt-4 pb-2">
                  <p className="text-primary text-[10px] font-black tracking-[0.3em] uppercase mb-2 drop-shadow-[0_0_6px_var(--color-primary)]">
                    Video Promocional
                  </p>
                </div>
                <video
                  src="/promos/cumpleanero-video.mp4"
                  controls
                  playsInline
                  preload="none"
                  poster="/promos/cumpleanero-flyer.webp"
                  className="w-full rounded-b-xl"
                />
              </motion.div>
            </div>

            {/* Right — info card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex flex-col gap-4"
            >
              {/* Descuento badge */}
              <div className="rounded-xl border border-primary/60 bg-primary/10 shadow-[0_0_24px_rgba(220,38,38,0.25)] p-6 text-center">
                <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">Tu regalo</p>
                <p className="text-primary font-heading font-black text-6xl leading-none drop-shadow-[0_0_24px_rgba(220,38,38,0.8)]">
                  50%
                </p>
                <p className="text-white font-heading font-bold text-lg tracking-widest uppercase mt-1">
                  de descuento
                </p>
                <p className="text-white/50 text-xs mt-1">en el Plan Mensual · válido el mes de tu cumpleaños</p>
              </div>

              {/* Requisitos */}
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-white font-heading font-black text-xs tracking-[0.3em] uppercase mb-4 drop-shadow-[0_0_6px_rgba(255,255,255,0.4)]">
                  Requisitos
                </h3>
                <ul className="flex flex-col gap-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5 drop-shadow-[0_0_6px_var(--color-primary)]" />
                    <div>
                      <p className="text-white text-sm font-semibold leading-snug">Presentar Carnet de Identidad</p>
                      <p className="text-white/45 text-xs mt-0.5">Vigente, para verificar la fecha de nacimiento</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5 drop-shadow-[0_0_6px_var(--color-primary)]" />
                    <div>
                      <p className="text-white text-sm font-semibold leading-snug">Solicitar el Plan Cumpleañero</p>
                      <p className="text-white/45 text-xs mt-0.5">Pedirlo en recepción <span className="font-bold text-white/70">antes del pago</span></p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Gift size={18} className="text-primary shrink-0 mt-0.5 drop-shadow-[0_0_6px_var(--color-primary)]" />
                    <div>
                      <p className="text-white text-sm font-semibold leading-snug">Válido las 7 sucursales</p>
                      <p className="text-white/45 text-xs mt-0.5">Consulta términos y condiciones en recepción</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <a
                href="https://wa.me/59162239239"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full bg-primary text-black font-bold py-3.5 px-6 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_0_20px_rgba(220,38,38,0.4)]"
              >
                <FaWhatsapp size={18} /> CONSULTAR PLAN CUMPLEAÑERO
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SUPLEMENTOS — teaser ─────────────────────────── */}
      <section id="suplementos" className="pt-4 pb-24 md:pt-16 md:pb-40">
        <div className="container mx-auto px-6 md:px-16">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-14"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              AESGYM · Tienda Oficial
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]">
              SUPLE<span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">MENTOS</span>
            </h2>
            <p className="text-white/60 text-sm mt-3 max-w-xl">
              Tienda especializada <span className="text-white font-semibold">dentro del gym</span>. Las mejores marcas internacionales y nacionales, con asesoría experta incluida.
            </p>
          </motion.div>

          {/* Categorías — mini preview */}
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-4 mb-6 md:mb-10">
            {[
              { emoji: "🥛", nombre: "Proteínas" },
              { emoji: "⚡", nombre: "Pre-Entrenos" },
              { emoji: "💪", nombre: "Creatina" },
              { emoji: "🔋", nombre: "Aminoácidos" },
              { emoji: "🔥", nombre: "Quemadores" },
              { emoji: "🌿", nombre: "Vitaminas" },
              { emoji: "📈", nombre: "Mass Gainers" },
              { emoji: "🎽", nombre: "Accesorios" },
            ].map((cat, i) => (
              <motion.div
                key={cat.nombre}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center"
              >
                <div className="text-xl mb-1">{cat.emoji}</div>
                <p className="text-white/70 text-[10px] font-bold leading-tight">{cat.nombre}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-br from-primary/10 via-black to-zinc-900 shadow-[0_0_40px_rgba(220,38,38,0.25)] p-7"
          >
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
            <div className="relative flex flex-col gap-4">
              <div>
                <p className="text-primary text-[10px] font-black tracking-[0.35em] uppercase mb-2 drop-shadow-[0_0_6px_var(--color-primary)]">
                  Zona Fitness Bolivia · Partner Oficial
                </p>
                <h3 className="text-white font-heading font-black text-2xl leading-tight">
                  Tu suplemento ideal,<br />
                  <span className="text-primary drop-shadow-[0_0_12px_var(--color-primary)]">a un paso del gym.</span>
                </h3>
                <p className="text-white/55 text-sm mt-2 leading-relaxed">
                  Disponible en las 7 sucursales AESGYM. Compra antes o después de entrenar, sin salir.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {["Marcas internacionales y nacionales", "Asesoría experta gratuita", "Productos 100% originales"].map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 shadow-[0_0_6px_var(--color-primary)]" />
                    <span className="text-white/75 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/suplementos"
                className="inline-flex items-center justify-center gap-3 w-full bg-primary text-black font-black py-3.5 px-6 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_0_20px_rgba(220,38,38,0.4)]"
              >
                Ver tienda completa <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
