import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, ChevronDown, MessageCircle, Navigation } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ciudades } from '@/data/branches';

const CIUDAD_EMOJIS: Record<string, string> = {
  'santa-cruz': '🌴',
  'cochabamba': '🌸',
  'la-paz': '⛰️',
  'el-alto': '🏔️',
  'oruro': '🎭',
  'sucre': '🏛️',
  'tarija': '🍇',
};

export default function SucursalesPage() {
  const [openCiudad, setOpenCiudad] = useState<string | null>('santa-cruz');

  const totalTiendas = ciudades.reduce((acc, c) => acc + c.sucursales.length, 0);

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative pt-24 pb-14 md:pt-36 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(220,38,38,0.18),transparent_60%)]" />
        <div className="relative container mx-auto px-6 md:px-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary font-heading font-bold text-xs tracking-[0.35em] uppercase mb-4 drop-shadow-[0_0_8px_var(--color-primary)]"
          >
            Bolivia Fitness · Red Nacional
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-[clamp(2.4rem,8vw,5.5rem)] uppercase leading-[0.9] tracking-[-0.04em] text-white mb-5"
          >
            NUESTRAS <span className="text-primary drop-shadow-[0_0_22px_rgba(220,38,38,0.5)]">TIENDAS</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/55 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          >
            {totalTiendas} puntos de venta en 7 ciudades de Bolivia.
            Encuentra tu tienda más cercana.
          </motion.p>

          {/* City count pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="flex flex-wrap justify-center gap-2 mt-8"
          >
            {ciudades.map(c => (
              <button
                key={c.id}
                onClick={() => setOpenCiudad(openCiudad === c.id ? null : c.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border transition-all duration-200 ${
                  openCiudad === c.id
                    ? 'bg-primary border-primary text-white shadow-[0_0_14px_rgba(220,38,38,0.45)]'
                    : 'border-white/15 text-white/50 hover:border-white/40 hover:text-white/80'
                }`}
              >
                {CIUDAD_EMOJIS[c.id]} {c.nombre} · {c.sucursales.length}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ACORDEÓN POR CIUDAD ──────────────────────── */}
      <section className="pb-28 md:pb-40">
        <div className="container mx-auto px-4 md:px-16 max-w-4xl flex flex-col gap-3">
          {ciudades.map((ciudad, ci) => {
            const isOpen = openCiudad === ciudad.id;
            return (
              <motion.div
                key={ciudad.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.06 }}
                className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? 'border-primary/50 shadow-[0_0_28px_rgba(220,38,38,0.18)]'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                {/* City header — toggle */}
                <button
                  onClick={() => setOpenCiudad(isOpen ? null : ciudad.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-5 bg-zinc-900/80 hover:bg-zinc-900 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl leading-none">{CIUDAD_EMOJIS[ciudad.id]}</span>
                    <div className="text-left">
                      <p className="font-heading font-black text-lg md:text-xl uppercase tracking-wide text-white leading-none">
                        {ciudad.nombre}
                      </p>
                      <p className="text-white/40 text-xs mt-1 font-medium">
                        {ciudad.sucursales.length} {ciudad.sucursales.length === 1 ? 'tienda' : 'tiendas'}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`shrink-0 transition-colors ${isOpen ? 'text-primary' : 'text-white/30'}`}
                  >
                    <ChevronDown size={22} />
                  </motion.div>
                </button>

                {/* Sucursales grid */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden bg-black/40"
                    >
                      <div className="grid sm:grid-cols-2 gap-3 p-4">
                        {ciudad.sucursales.map((s, si) => (
                          <motion.div
                            key={s.id}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: si * 0.07 }}
                            className="rounded-xl border border-white/8 bg-zinc-900/60 overflow-hidden group hover:border-primary/30 hover:shadow-[0_0_18px_rgba(220,38,38,0.12)] transition-all duration-300"
                          >
                            {/* Image placeholder */}
                            <div className="relative h-36 bg-zinc-800 overflow-hidden">
                              <img
                                src={s.imagen ?? '/logo-bf.png'}
                                alt={s.nombre}
                                loading="lazy"
                                className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                                  s.imagen ? 'object-cover' : 'object-contain p-8 opacity-30'
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-transparent to-transparent" />
                              <span className="absolute bottom-2 left-3 font-heading font-black text-xs uppercase tracking-widest text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                                {s.nombre}
                              </span>
                            </div>

                            {/* Info */}
                            <div className="p-4 flex flex-col gap-3">
                              <div className="flex items-start gap-2.5">
                                <MapPin size={14} className="text-primary shrink-0 mt-0.5 drop-shadow-[0_0_4px_var(--color-primary)]" />
                                <p className="text-white/75 text-xs leading-snug">{s.direccion}</p>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <Clock size={14} className="text-white/35 shrink-0" />
                                <p className="text-white/45 text-xs">{s.horario}</p>
                              </div>

                              {/* Action buttons */}
                              <div className="flex gap-2 pt-1">
                                <a
                                  href={s.mapsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/35 transition-all duration-200 text-white text-[11px] font-bold uppercase tracking-wider"
                                >
                                  <Navigation size={12} className="shrink-0" />
                                  Ver ubicación
                                </a>
                                <a
                                  href={`https://wa.me/${s.whatsapp}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#25D366]/15 border border-[#25D366]/30 hover:bg-[#25D366]/25 hover:border-[#25D366]/60 transition-all duration-200 text-[#25D366] text-[11px] font-bold uppercase tracking-wider"
                                >
                                  <FaWhatsapp size={13} className="shrink-0" />
                                  WhatsApp
                                </a>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
