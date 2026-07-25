import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const paquetes = [
  {
    img: '/promos/nutricionista-30bs.jpg',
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
    img: '/promos/nutricionista-100bs.jpg',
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

  useEffect(() => {
    if (!imgLightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setImgLightbox(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imgLightbox]);

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* Lightbox zoom */}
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

      <section className="py-20">
        <div className="container mx-auto px-6">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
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
          <div className="grid md:grid-cols-2 gap-6 mb-10">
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
                  className="relative overflow-hidden cursor-zoom-in group"
                  onClick={() => setImgLightbox(pkg.img)}
                >
                  <img
                    src={pkg.img}
                    alt={pkg.alt}
                    loading="lazy"
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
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
            className="rounded-xl border border-white/10 bg-white/[0.03] p-6 flex flex-col sm:flex-row items-center justify-between gap-5 max-w-2xl mx-auto"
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

        </div>
      </section>
    </div>
  );
}
