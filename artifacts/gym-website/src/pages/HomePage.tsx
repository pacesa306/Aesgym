import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTiktok } from 'react-icons/fa';

const socialLinks = [
  {
    icon: FaInstagram,
    platform: "Instagram",
    handle: "@aesgym_bolivia",
    url: "https://www.instagram.com/aesgym_bolivia?igsh=MXQybHgxZmw1a2FxYw==",
    color: "hover:border-pink-500/60 hover:text-pink-400",
    glow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]",
  },
  {
    icon: FaFacebook,
    platform: "Facebook",
    handle: "AESGYM Bolivia",
    url: "https://www.facebook.com/share/1ERdd4zn4q/",
    color: "hover:border-blue-500/60 hover:text-blue-400",
    glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Piraí",
    handle: "@aesgym_pirai",
    url: "https://www.tiktok.com/@aesgym_pirai",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Satélite Norte",
    handle: "@aesgym.bo.sn",
    url: "https://www.tiktok.com/@aesgym.bo.sn",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Radial 17/2",
    handle: "@aesgym_radial17",
    url: "https://www.tiktok.com/@aesgym_radial17?_r=1&_t=ZS-98GT0SV6bRs",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Melchor Pinto",
    handle: "@aesgym_melchorpinto_24h",
    url: "https://www.tiktok.com/@aesgym_melchorpinto_24h?_r=1&_t=ZS-98GXD6SDyJp",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Banzer",
    handle: "@aesgym_banzer_24horas",
    url: "https://www.tiktok.com/@aesgym_banzer_24horas?_r=1&_t=ZS-98GVpct45bw",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Equipetrol",
    handle: "@aesgym.equipetro",
    url: "https://www.tiktok.com/@aesgym.equipetro?_r=1&_t=ZS-98GUrl8ABHx",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaTiktok,
    platform: "TikTok — Centro",
    handle: "@aesgym.centro",
    url: "https://www.tiktok.com/@aesgym.centro",
    color: "hover:border-white/40 hover:text-white",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
  },
  {
    icon: FaWhatsapp,
    platform: "WhatsApp Principal",
    handle: "+591 62239239",
    url: "https://wa.me/59162239239",
    color: "hover:border-green-500/60 hover:text-green-400",
    glow: "hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]",
  },
];

const promoImages = [
  { src: "/promos/promo-150.jpg", alt: "Promo Amigos — 150 Bs/mes — Satélite Norte" },
  { src: "/promos/promo-170.jpg", alt: "Promo Amigos — 170 Bs/mes — Radial 17/2, Piraí, Centro" },
  { src: "/promos/promo-200.jpg", alt: "Promo Amigos — 200 Bs/mes — Banzer, Equipetrol, Melchor Pinto" },
];

const quienesSomosImages = [
  { src: "/quienes-somos/qs.jpg", label: "¿Quiénes Somos?" },
  { src: "/quienes-somos/mision.jpg", label: "Misión" },
  { src: "/quienes-somos/vision.jpg", label: "Visión" },
];

function PromoCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => (i - 1 + promoImages.length) % promoImages.length);
  const next = () => setCurrent(i => (i + 1) % promoImages.length);

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Image container */}
      <div className="relative overflow-hidden rounded-sm bg-black" style={{ aspectRatio: '9/16' }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={promoImages[current].src}
            alt={promoImages[current].alt}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="w-full h-full object-contain"
          />
        </AnimatePresence>

        {/* Prev / Next */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 transition-colors"
          aria-label="Anterior"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 transition-colors"
          aria-label="Siguiente"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {promoImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-primary scale-110' : 'bg-white/30 hover:bg-white/60'}`}
            aria-label={`Promo ${i + 1}`}
          />
        ))}
      </div>

      {/* Caption */}
      <p className="text-center text-gray-400 text-sm mt-3">{promoImages[current].alt}</p>
    </div>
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
              className="w-full lg:w-1/2 grid grid-cols-3 gap-3"
            >
              {quienesSomosImages.map((img, i) => (
                <motion.div
                  key={img.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="relative rounded-sm overflow-hidden bg-zinc-900 group cursor-pointer"
                  style={{ aspectRatio: '1/1' }}
                  onClick={() => setQsLightbox(i)}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/90 transition-colors duration-300" />
                  <span className="absolute bottom-2 left-2 right-2 text-xs font-bold text-white tracking-wider uppercase text-center leading-tight">
                    {img.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Redes sociales */}
      <section id="redes-sociales" className="py-24 bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4"
            >
              REDES <span className="text-primary">SOCIALES</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-lg"
            >
              Síguenos en nuestras redes sociales y mantente al día con promociones, eventos y novedades.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {socialLinks.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={`${item.platform}-${i}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.05 }}
                  className={`glass-card rounded-sm p-5 flex flex-col items-center gap-3 text-center border border-white/10 transition-all duration-300 ${item.color} ${item.glow}`}
                >
                  <Icon size={32} className="shrink-0" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-0.5">{item.platform}</p>
                    <p className="text-white text-xs font-medium break-all">{item.handle}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promociones mes de julio */}
      <section id="promociones" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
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

          <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
            {/* Carousel */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-auto"
            >
              <PromoCarousel />
            </motion.div>

            {/* CTA block */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex flex-col gap-6 max-w-sm"
            >
              <div className="glass-card rounded-sm p-6 border border-primary/30">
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
        </div>
      </section>

    </div>
  );
}
