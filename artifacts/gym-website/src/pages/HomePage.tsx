import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'wouter';

const promoImages = [
  { src: "/promos/promo-150.jpg", alt: "Promoción Plan 150 Bs" },
  { src: "/promos/promo-170.jpg", alt: "Promoción Plan 170 Bs" },
  { src: "/promos/promo-200.jpg", alt: "Promoción Plan 200 Bs" },
];


const quienesSomosImages = [
  { src: "/quienes-somos/qs.jpg", label: "¿Quiénes Somos?" },
  { src: "/quienes-somos/mision.jpg", label: "Misión" },
  { src: "/quienes-somos/vision.jpg", label: "Visión" },
];

function PromoGrid() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10"
              onClick={() => setLightbox(null)}
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); setLightbox(i => i !== null ? (i - 1 + promoImages.length) % promoImages.length : null); }}
            >
              <ChevronLeft size={40} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={promoImages[lightbox].src}
              alt={promoImages[lightbox].alt}
              className="max-h-[92vh] max-w-[92vw] object-contain rounded-sm"
              onClick={e => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); setLightbox(i => i !== null ? (i + 1) % promoImages.length : null); }}
            >
              <ChevronRight size={40} />
            </button>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-gray-400 text-sm tracking-wider">
              {promoImages[lightbox].alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Column grid */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
        {promoImages.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative overflow-hidden rounded-sm bg-zinc-900 cursor-pointer group"
            style={{ aspectRatio: '9/16' }}
            onClick={() => setLightbox(i)}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>
    </>
  );
}

export default function HomePage() {
  const [qsLightbox, setQsLightbox] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* Lightbox — ¿Quiénes somos? images */}
      <AnimatePresence>
        {qsLightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setQsLightbox(null)}
          >
            <button
              className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10"
              onClick={() => setQsLightbox(null)}
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); setQsLightbox(i => i !== null ? (i - 1 + quienesSomosImages.length) % quienesSomosImages.length : null); }}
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
      <section id="quienes-somos" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Text block */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 flex flex-col justify-center"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
                ¿QUIÉNES <span className="text-primary">SOMOS?</span>
              </h2>
              <p className="text-gray-300 text-xl md:text-2xl leading-relaxed mb-6">
                Somos una cadena de gimnasios apasionada por el culturismo y el bienestar físico y mental. Contamos con los mejores atletas de toda Bolivia y organizamos eventos a través de{' '}
                <span className="text-primary font-semibold">AESGYM Bolivia</span>.
              </p>
            </motion.div>

            {/* Images — clickable to open lightbox */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="w-full lg:w-3/5 grid grid-cols-3 gap-3"
            >
              {quienesSomosImages.map((img, i) => (
                <motion.div
                  key={img.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="relative rounded-sm overflow-hidden bg-zinc-900 group cursor-pointer"
                  style={{ aspectRatio: '3/4' }}
                  onClick={() => setQsLightbox(i)}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/90 transition-colors duration-300" />
                  <span className="absolute bottom-3 left-2 right-2 text-sm font-bold text-white tracking-wider uppercase text-center leading-tight">
                    {img.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Arrow CTA → Sucursales */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-12"
          >
            <Link
              href="/sucursales"
              className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/40 rounded-full px-5 py-3 transition-all duration-300"
            >
              {/* Circular logo — cropped from screenshot */}
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shrink-0 shadow-[0_0_12px_rgba(255,255,255,0.1)]">
                <img
                  src="/aesgym-logo-tiktok.jpg"
                  alt="AESGYM Bodybuilding"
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

          {/* Collage sucursales */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-10"
          >
            <Link href="/sucursales">
              <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-[0_0_40px_rgba(220,38,38,0.15)] cursor-pointer group">
                <img
                  src="/sucursales-collage.jpg"
                  alt="AESGYM Sucursales"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Promociones mes de julio */}
      <section id="promociones" className="pt-10 pb-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4"
            >
              PROMOCIONES <span className="text-primary">MES DE JULIO</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-lg"
            >
              Promociones especiales por el mes patrio. Válidas del 23 al 26 de julio. ¡Inscríbete ahora!
            </motion.p>
          </div>

          {/* Promo images — full-width vertical columns */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <PromoGrid />
          </motion.div>

          {/* CTA block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex justify-center"
          >
            <div className="glass-card rounded-sm p-6 border border-primary/30 max-w-lg w-full">
              <p className="text-primary font-bold text-xs uppercase tracking-widest mb-3">Promo Amigos — Julio 2025</p>
              <h3 className="text-white font-heading font-bold text-2xl mb-3 leading-tight">
                Trae a un amigo y ambos entrenan juntos
              </h3>
              <ul className="flex flex-col gap-2 text-gray-300 text-sm mb-5">
                <li className="flex items-center gap-2"><span className="text-primary font-bold">Bs 150</span> — Satélite Norte</li>
                <li className="flex items-center gap-2"><span className="text-primary font-bold">Bs 170</span> — Radial 17/2, Piraí, Centro</li>
                <li className="flex items-center gap-2"><span className="text-primary font-bold">Bs 200</span> — Banzer, Equipetrol, Melchor Pinto</li>
              </ul>
              <a
                href="https://wa.me/59162239239"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full bg-primary text-black font-bold py-3 px-6 rounded-sm hover:bg-white transition-colors tracking-wider text-sm"
              >
                <FaWhatsapp size={18} /> CONSULTAR PROMO
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
