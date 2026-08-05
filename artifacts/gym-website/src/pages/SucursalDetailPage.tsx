import React from 'react';
import { Link, useParams } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Clock, Phone, Navigation, ChevronRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ciudades } from '@/data/branches';

// Extract q= param from a google maps URL to build an embed
function mapsEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    const q = u.searchParams.get('q') ?? '';
    return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed&hl=es&z=16`;
  } catch {
    return '';
  }
}

const CIUDAD_META: Record<string, { emoji: string }> = {
  'santa-cruz': { emoji: '🌴' },
  'cochabamba': { emoji: '🌸' },
  'la-paz':     { emoji: '⛰️' },
  'el-alto':    { emoji: '🏔️' },
  'oruro':      { emoji: '🎭' },
  'sucre':      { emoji: '🏛️' },
  'tarija':     { emoji: '🍇' },
};

export default function SucursalDetailPage() {
  const { id } = useParams<{ id: string }>();

  // Find branch + parent city
  let branch = null;
  let ciudad = null;
  for (const c of ciudades) {
    const found = c.sucursales.find(s => s.id === id);
    if (found) { branch = found; ciudad = c; break; }
  }

  if (!branch || !ciudad) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-6 px-6">
        <p className="text-white/40 text-sm uppercase tracking-widest">Sucursal no encontrada</p>
        <Link href="/sucursales" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors text-sm font-bold tracking-wider uppercase">
          <ArrowLeft size={15} /> Volver a tiendas
        </Link>
      </div>
    );
  }

  const embedUrl = mapsEmbedUrl(branch.mapsUrl);
  const meta = CIUDAD_META[ciudad.id];

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── BREADCRUMB ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-5 md:px-10 pt-6 pb-0"
      >
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/30">
          <Link href="/sucursales" className="hover:text-white transition-colors">Tiendas</Link>
          <ChevronRight size={10} className="text-white/20" />
          <span className="text-white/55">{ciudad.nombre}</span>
          <ChevronRight size={10} className="text-white/20" />
          <span className="text-primary">{branch.nombre}</span>
        </div>
      </motion.div>

      {/* ── HERO FOTO ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative mt-4 mx-auto max-w-2xl px-4 md:px-10"
      >
        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-zinc-900 shadow-[0_8px_40px_rgba(0,0,0,0.7)]">
          {branch.imagen ? (
            <img
              src={branch.imagen}
              alt={branch.nombre}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
              <img src="/logo-bf.png" alt="Bolivia Fitness" className="w-24 h-24 object-contain opacity-15" />
            </div>
          )}
          {/* Gradient overlay bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Branch name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{meta?.emoji}</span>
              <span className="text-white/50 text-xs font-bold uppercase tracking-widest">{ciudad.nombre}</span>
            </div>
            <h1 className="font-heading font-black text-xl md:text-3xl text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {branch.nombre}
            </h1>
          </div>
        </div>
      </motion.div>

      {/* ── DETALLE ─────────────────────────────────── */}
      <div className="mx-auto max-w-2xl px-4 md:px-10 mt-4 pb-28 flex flex-col gap-4">

        {/* Mapa embebido */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
          style={{ height: 200 }}
        >
          {embedUrl ? (
            <iframe
              src={embedUrl}
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Mapa ${branch.nombre}`}
              className="grayscale-[60%] brightness-75 hover:grayscale-0 hover:brightness-90 transition-all duration-500"
            />
          ) : (
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
              <p className="text-white/30 text-xs">Mapa no disponible</p>
            </div>
          )}
        </motion.div>

        {/* Info card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border border-white/10 bg-zinc-900/60 divide-y divide-white/8"
        >
          {/* Dirección */}
          <div className="flex items-start gap-3.5 px-5 py-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin size={15} className="text-primary" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/35 mb-0.5">Dirección</p>
              <p className="text-white/80 text-sm leading-snug">{branch.direccion}</p>
            </div>
          </div>

          {/* Horario */}
          <div className="flex items-start gap-3.5 px-5 py-4">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
              <Clock size={15} className="text-white/40" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/35 mb-0.5">Horario</p>
              <p className="text-white/70 text-sm leading-snug">{branch.horario}</p>
            </div>
          </div>

          {/* Teléfono */}
          <div className="flex items-start gap-3.5 px-5 py-4">
            <div className="w-8 h-8 rounded-lg bg-[#25D366]/10 flex items-center justify-center shrink-0 mt-0.5">
              <Phone size={15} className="text-[#25D366]" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/35 mb-0.5">Contacto</p>
              <p className="text-white/70 text-sm">+{branch.whatsapp}</p>
            </div>
          </div>
        </motion.div>

        {/* Promo badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-primary/30 bg-primary/8 px-5 py-4"
        >
          <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Promoción destacada</p>
          <p className="text-primary font-bold text-sm">🎁 Regalo gratis con cada compra en tienda</p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="grid grid-cols-2 gap-3"
        >
          <a
            href={`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(`Hola! Me interesa visitar su tienda en ${branch.nombre}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1aad52] text-black font-black py-4 rounded-xl tracking-wider text-sm transition-all active:scale-[0.97] shadow-[0_4px_20px_rgba(37,211,102,0.35)]"
          >
            <FaWhatsapp size={17} /> WhatsApp
          </a>
          <a
            href={branch.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/35 text-white font-black py-4 rounded-xl tracking-wider text-sm transition-all active:scale-[0.97]"
          >
            <Navigation size={15} /> Ver en Maps
          </a>
        </motion.div>

        {/* Volver */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="pt-2"
        >
          <Link
            href="/sucursales"
            className="inline-flex items-center gap-2 text-white/35 hover:text-white transition-colors text-xs font-bold tracking-widest uppercase"
          >
            <ArrowLeft size={13} /> Volver a tiendas
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
