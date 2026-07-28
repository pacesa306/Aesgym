import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Phone, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

const resultados = [
  '/nutricionista/resultado1.webp',
  '/nutricionista/resultado2.webp',
  '/nutricionista/resultado3.webp',
  '/nutricionista/resultado4.webp',
  '/nutricionista/resultado5.webp',
  '/nutricionista/resultado6.webp',
  '/nutricionista/resultado7.webp',
  '/nutricionista/resultado8.webp',
  '/nutricionista/resultado9.webp',
  '/nutricionista/resultado10.webp',
  '/nutricionista/resultado11.webp',
];

const paquetes = [
  {
    img: '/promos/nutricionista-30bs.webp',
    alt: 'Paquete Especial +30 Bs',
    precio: '+ 30 Bs',
    subtitulo: 'Medición Antropométrica',
    highlight: false,
    badge: null as string | null,
    items: [
      'Evaluación física antropométrica completa',
      'Interpretación y explicación de resultados',
      'Informe On-Line detallado',
      'Recomendación profesional',
    ],
  },
  {
    img: '/promos/nutricionista-100bs.webp',
    alt: 'Paquete Especial +100 Bs',
    precio: '+ 100 Bs',
    subtitulo: 'Dieta Personalizada',
    highlight: true,
    badge: 'Paquete Más Completo',
    items: [
      'Evaluación física completa',
      'Informe On-Line detallado',
      'Interpretación y explicación de resultados',
      'Plan de alimentación acorde al objetivo',
      'Plan de suplementación',
    ],
  },
];

export default function NutricionistaPage() {
  const [imgLightbox, setImgLightbox] = useState<string | null>(null);
  const [resultadoLightbox, setResultadoLightbox] = useState<number | null>(null);
  const touchStartX = useRef<number>(0);

  useEffect(() => {
    if (!imgLightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setImgLightbox(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imgLightbox]);

  useEffect(() => {
    if (resultadoLightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResultadoLightbox(null);
      if (e.key === 'ArrowLeft') setResultadoLightbox(i => i !== null ? (i - 1 + resultados.length) % resultados.length : null);
      if (e.key === 'ArrowRight') setResultadoLightbox(i => i !== null ? (i + 1) % resultados.length : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resultadoLightbox]);

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* Lightbox zoom — paquetes */}
      <AnimatePresence>
        {imgLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center"
            onClick={() => setImgLightbox(null)}
          >
            <button
              className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10"
              onClick={() => setImgLightbox(null)}
              aria-label="Cerrar"
            >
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

      {/* Lightbox resultados — navegable */}
      <AnimatePresence>
        {resultadoLightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/98 flex items-center justify-center"
            onClick={() => setResultadoLightbox(null)}
            onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 50)
                setResultadoLightbox(i => i !== null
                  ? (dx < 0 ? (i + 1) % resultados.length : (i - 1 + resultados.length) % resultados.length)
                  : null);
            }}
          >
            <button className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10" onClick={() => setResultadoLightbox(null)} aria-label="Cerrar"><X size={32} /></button>
            <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2" onClick={e => { e.stopPropagation(); setResultadoLightbox(i => i !== null ? (i - 1 + resultados.length) % resultados.length : null); }} aria-label="Anterior"><ChevronLeft size={40} /></button>
            <motion.img
              key={resultadoLightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={resultados[resultadoLightbox]}
              alt={`Resultado ${resultadoLightbox + 1}`}
              className="max-h-[92vh] max-w-[92vw] object-contain rounded-sm"
              onClick={e => e.stopPropagation()}
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2" onClick={e => { e.stopPropagation(); setResultadoLightbox(i => i !== null ? (i + 1) % resultados.length : null); }} aria-label="Siguiente"><ChevronRight size={40} /></button>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-gray-400 text-sm tracking-wider">{resultadoLightbox + 1} / {resultados.length}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="py-20 md:py-36">
        <div className="container mx-auto px-6 md:px-16">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 md:mb-20"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              AESGYM · Servicio Profesional
            </p>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]">
              NUTRI<span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">CIONISTA</span>
            </h1>
            <p className="text-white/60 text-sm mt-3 max-w-xl">
              Paquetes especiales de nutrición y evaluación física para potenciar tus resultados.
              Con el pago de tu membresía, elige el paquete que mejor se adapte a tu objetivo.
            </p>
          </motion.div>

          {/* Tarjetas de paquetes */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 mb-10 md:mb-16">
            {paquetes.map((pkg, i) => (
              <motion.div
                key={pkg.precio}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-xl overflow-hidden flex flex-col border ${
                  pkg.highlight
                    ? 'border-primary/40 shadow-[0_0_28px_rgba(220,38,38,0.25)] bg-zinc-900/60'
                    : 'border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.04)] bg-zinc-900/60'
                }`}
              >
                {pkg.badge && (
                  <div className="bg-primary px-4 py-1.5 flex items-center justify-center">
                    <p className="text-black font-heading font-black text-xs tracking-[0.2em] uppercase">
                      {pkg.badge}
                    </p>
                  </div>
                )}

                {/* Imagen con zoom */}
                <div
                  className="relative overflow-hidden cursor-zoom-in group bg-black"
                  style={{ border: '1.5px solid rgba(255,255,255,0.18)', boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 0 16px rgba(255,255,255,0.2), 0 0 28px rgba(220,38,38,0.12)' }}
                  onClick={() => setImgLightbox(pkg.img)}
                >
                  <div className="absolute inset-0 z-10 pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1), inset 0 1px 0 rgba(255,255,255,0.25)' }} />
                  <img
                    src={pkg.img}
                    alt={pkg.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 z-20" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-white font-heading font-black text-2xl">Membresía</span>
                    <span className="text-primary font-heading font-black text-2xl drop-shadow-[0_0_10px_var(--color-primary)]">
                      {pkg.precio}
                    </span>
                  </div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-4">
                    Paquete Especial · {pkg.subtitulo}
                  </p>
                  <ul className="flex flex-col gap-2.5 text-sm flex-1 mb-5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                        <span className="text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://wa.me/59178646366"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2.5 w-full font-bold py-3 px-5 rounded-xl transition-colors text-sm tracking-wider ${
                      pkg.highlight
                        ? 'bg-primary text-black hover:bg-white shadow-[0_0_16px_rgba(220,38,38,0.35)]'
                        : 'border border-white/20 text-white hover:border-white/60 hover:bg-white/5'
                    }`}
                  >
                    <FaWhatsapp size={16} /> CONSULTAR PAQUETE
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contacto nutricionista */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 max-w-2xl md:max-w-4xl mx-auto mb-20 md:mb-32"
          >
            <div>
              <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">
                Nutricionista AESGYM
              </p>
              <p className="text-white font-heading font-black text-xl leading-tight">Valeri Werli</p>
              <p className="text-white/50 text-xs mt-0.5">
                CEO NutriWellness · CEO NutriFit Bolivia
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="tel:+59178646366"
                className="inline-flex items-center justify-center gap-2.5 border border-white/20 text-white font-bold py-3 px-5 rounded-xl hover:border-white/60 hover:bg-white/5 transition-all text-sm tracking-wider"
              >
                <Phone size={16} className="text-primary" /> 78646366
              </a>
              <a
                href="https://wa.me/59178646366"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-primary text-black font-bold py-3 px-5 rounded-xl hover:bg-white transition-colors text-sm tracking-wider shadow-[0_0_16px_rgba(220,38,38,0.35)]"
              >
                <FaWhatsapp size={16} /> CONSULTAR
              </a>
            </div>
          </motion.div>

          {/* ── RESULTADOS ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-14"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              NutriWellness · Transformaciones Reales
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]">
              NUESTROS <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">RESULTADOS</span>
            </h2>
            <p className="text-white/60 text-sm mt-3 max-w-xl">
              Transformaciones reales de personas reales. Disciplina, nutrición y entrenamiento inteligente.
            </p>
          </motion.div>

          {/* Imagen asesoramiento personalizado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-12 cursor-zoom-in group"
            onClick={() => setImgLightbox('/nutricionista/asesoramiento-personalizado.jpg')}
          >
            <div className="relative overflow-hidden rounded-xl shadow-[0_0_32px_rgba(220,38,38,0.25)]" style={{ aspectRatio: '4/3' }}>
              <img
                src="/nutricionista/asesoramiento-personalizado.jpg"
                alt="Asesoramiento Nutricional Personalizado — Paquete 3 meses"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ objectPosition: 'center 35%' }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 rounded-full px-4 py-2">
                  <span className="text-white text-xs font-black tracking-widest uppercase">Toca para ampliar</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Grid resultados con marco rojo brilloso */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 mb-10 md:mb-16">
            {resultados.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group cursor-pointer"
                onClick={() => setResultadoLightbox(i)}
              >
                {/* Marco brilloso rojo */}
                <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-br from-primary via-red-700 to-primary/40 opacity-80 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_18px_rgba(220,38,38,0.6)] group-hover:shadow-[0_0_30px_rgba(220,38,38,0.9)]" />
                {/* Contenido */}
                <div className="relative rounded-2xl overflow-hidden bg-zinc-900">
                  <img
                    src={src}
                    alt={`Resultado ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Overlay hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/90 rounded-full px-4 py-1.5 shadow-[0_0_16px_rgba(220,38,38,0.7)]">
                      <span className="text-white text-[10px] font-black tracking-widest uppercase">Ver</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Frase motivacional */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-primary font-heading font-black text-lg md:text-xl tracking-widest uppercase drop-shadow-[0_0_12px_var(--color-primary)]">
              "No es suerte, no es genética, es disciplina."
            </p>
          </motion.div>

          {/* Banner NutriWellness */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-br from-primary/10 via-black to-zinc-900 shadow-[0_0_40px_rgba(220,38,38,0.25)] p-7 max-w-2xl mx-auto"
          >
            <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
            <div className="relative flex flex-col gap-5">
              <div>
                <p className="text-primary text-[10px] font-black tracking-[0.35em] uppercase mb-2 drop-shadow-[0_0_6px_var(--color-primary)]">
                  Empresa Oficial · Nutrición y Bienestar
                </p>
                <h3 className="text-white font-heading font-black text-2xl leading-tight">
                  Nutri<span className="text-primary drop-shadow-[0_0_12px_var(--color-primary)]">Wellness</span> Bolivia
                </h3>
                <p className="text-white/55 text-sm mt-2 leading-relaxed">
                  La empresa de nutrición y bienestar de Valeri Werli. Planes personalizados, evaluaciones físicas y asesoría profesional para alcanzar tu mejor versión.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {[
                  "Planes de alimentación 100% personalizados",
                  "Seguimiento y ajustes periódicos",
                  "Atención online y presencial",
                  "Experiencia en atletas de competencia y público general",
                ].map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 shadow-[0_0_6px_var(--color-primary)]" />
                    <span className="text-white/75 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/nutriwellness_bo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[#E1306C] to-[#833AB4] text-white font-bold py-3.5 px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wider text-sm shadow-[0_4px_20px_rgba(225,48,108,0.35)]"
                >
                  <FaInstagram size={20} />
                  @nutriwellness_bo
                </a>
                <a
                  href="https://wa.me/59178646366"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full bg-primary text-black font-bold py-3.5 px-6 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                >
                  <FaWhatsapp size={20} /> CONTACTAR NUTRICIONISTA
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
