import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { MapPin, Clock, ShoppingBag, Star, ChevronRight } from 'lucide-react';

const categorias = [
  {
    nombre: 'Proteínas',
    emoji: '🥛',
    desc: 'Whey, caseína, isolada, hidrolizada y vegana. Las mejores marcas en un solo lugar.',
    productos: ['Whey Protein', 'Caseína', 'Proteína Isolada', 'Proteína Vegana', 'Egg Protein'],
    color: 'from-blue-900/40 to-blue-950/20',
    border: 'border-blue-500/30',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.15)]',
  },
  {
    nombre: 'Pre-Entrenos',
    emoji: '⚡',
    desc: 'Energía explosiva, foco mental y pump extremo para romper tus límites.',
    productos: ['C4 Original', 'Ghost Legend', 'Nitraflex', 'Bulk Black', 'Mr. Hyde'],
    color: 'from-yellow-900/40 to-yellow-950/20',
    border: 'border-yellow-500/30',
    glow: 'shadow-[0_0_24px_rgba(234,179,8,0.15)]',
  },
  {
    nombre: 'Creatina',
    emoji: '💪',
    desc: 'Monohidratada, HCl y fórmulas avanzadas para maximizar tu fuerza y potencia.',
    productos: ['Creapure', 'Creatine HCl', 'Creatine Monohydrate', 'Kre-Alkalyn', 'Cell-Tech'],
    color: 'from-red-900/40 to-red-950/20',
    border: 'border-primary/30',
    glow: 'shadow-[0_0_24px_rgba(220,38,38,0.15)]',
  },
  {
    nombre: 'Aminoácidos',
    emoji: '🔋',
    desc: 'BCAA, EAA, glutamina y más. Recuperación y crecimiento muscular óptimos.',
    productos: ['BCAA 2:1:1', 'EAA Complex', 'Glutamina', 'Arginina', 'Beta-Alanina'],
    color: 'from-green-900/40 to-green-950/20',
    border: 'border-green-500/30',
    glow: 'shadow-[0_0_24px_rgba(34,197,94,0.15)]',
  },
  {
    nombre: 'Quemadores',
    emoji: '🔥',
    desc: 'Termogénicos y fat burners para acelerar tu metabolismo y definición.',
    productos: ['Hydroxycut', 'Lipo-6 Black', 'OxyShred', 'Burn-XT', 'Cellucor Super HD'],
    color: 'from-orange-900/40 to-orange-950/20',
    border: 'border-orange-500/30',
    glow: 'shadow-[0_0_24px_rgba(249,115,22,0.15)]',
  },
  {
    nombre: 'Vitaminas & Salud',
    emoji: '🌿',
    desc: 'Multivitamínicos, omega-3, vitamina D3 y suplementos para tu bienestar general.',
    productos: ['Multivitamínico', 'Omega-3', 'Vitamina D3', 'Zinc + Magnesio', 'Colágeno'],
    color: 'from-purple-900/40 to-purple-950/20',
    border: 'border-purple-500/30',
    glow: 'shadow-[0_0_24px_rgba(168,85,247,0.15)]',
  },
  {
    nombre: 'Ganadores de Masa',
    emoji: '📈',
    desc: 'Mass gainers y hipercalóricos para maximizar tu volumen muscular.',
    productos: ['Serious Mass', 'True-Mass', 'Mega Mass', 'Up Your Mass', 'Real Gains'],
    color: 'from-indigo-900/40 to-indigo-950/20',
    border: 'border-indigo-500/30',
    glow: 'shadow-[0_0_24px_rgba(99,102,241,0.15)]',
  },
  {
    nombre: 'Accesorios',
    emoji: '🎽',
    desc: 'Shakers, guantes, cinturones, correas y todo lo que necesitas para entrenar.',
    productos: ['Shakers', 'Guantes', 'Cinturones', 'Rodilleras', 'Straps'],
    color: 'from-zinc-800/40 to-zinc-900/20',
    border: 'border-white/15',
    glow: 'shadow-[0_0_24px_rgba(255,255,255,0.05)]',
  },
];

const marcas = [
  'Optimum Nutrition', 'MuscleTech', 'BSN', 'Dymatize', 'Cellucor',
  'Ghost', 'Redcon1', 'Allmax', 'Rule1', 'EVL Nutrition',
  'NutriFit Bolivia', 'NutreExplosion', 'Señor Maca',
];

const sucursalesConTienda = [
  'Banzer (Av. Banzer)',
  'Radial 17 (2do anillo)',
  'Centro (Plaza 24 de Septiembre)',
  'Satélite Norte',
  'Piraí',
  'Melchor Pinto',
  'UTEPSA',
];

export default function ZonaFitnessPage() {
  const [categoriaActiva, setCategoriaActiva] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-24 md:pb-32">
        {/* Fondo degradado */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        {/* Glow rojo de fondo */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/8 blur-[100px] pointer-events-none" />

        <div className="relative container mx-auto px-6 md:px-16">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            <span className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/40 rounded-full px-4 py-1.5 text-xs font-black tracking-widest uppercase text-primary shadow-[0_0_12px_rgba(220,38,38,0.2)]">
              <ShoppingBag size={12} /> Tienda Oficial
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/20 rounded-full px-4 py-1.5 text-xs font-black tracking-widest uppercase text-white/70">
              <MapPin size={12} /> Dentro del gym
            </span>
          </motion.div>

          {/* Título */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-6"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              AESGYM · Partner Oficial de Suplementación
            </p>
            <h1 className="text-5xl md:text-7xl font-heading font-black text-white leading-[0.9] drop-shadow-[0_2px_16px_rgba(255,255,255,0.15)] mb-2">
              ZONA
            </h1>
            <h1 className="text-5xl md:text-7xl font-heading font-black leading-[0.9] mb-5">
              <span className="text-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.8)]">FITNESS</span>
              <span className="text-white"> BOLIVIA</span>
            </h1>
            <p className="text-white/65 text-base leading-relaxed max-w-xl">
              La tienda de suplementación deportiva dentro de AESGYM. Las mejores marcas internacionales y nacionales con asesoría experta, disponibles antes y después de tu entrenamiento.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="grid grid-cols-3 gap-3 mb-8 max-w-lg"
          >
            {[
              { valor: '7', label: 'Sucursales' },
              { valor: '+50', label: 'Marcas' },
              { valor: '100%', label: 'Originales' },
            ].map((s) => (
              <div key={s.label} className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center">
                <p className="text-primary font-heading font-black text-2xl drop-shadow-[0_0_10px_var(--color-primary)]">{s.valor}</p>
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="flex flex-col sm:flex-row gap-3 max-w-md"
          >
            <a
              href="https://www.instagram.com/zonafitness_bolivia"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#E1306C] to-[#833AB4] text-white font-black py-4 px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wider text-sm shadow-[0_4px_24px_rgba(225,48,108,0.4)]"
            >
              <FaInstagram size={20} />
              @zonafitness_bolivia
            </a>
            <a
              href="https://wa.me/59176321802"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-3 bg-primary text-black font-black py-4 px-6 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_4px_24px_rgba(220,38,38,0.4)]"
            >
              <FaWhatsapp size={20} />
              Consultar
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── INFO RÁPIDA ───────────────────────────────── */}
      <section className="py-8 md:py-16 border-y border-white/8 bg-white/[0.02]">
        <div className="container mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-10">
            {[
              {
                icon: <MapPin size={22} className="text-primary" />,
                titulo: 'Dentro del Gym',
                desc: 'Disponible en las 7 sucursales AESGYM. Compra antes o después de entrenar sin salir.',
              },
              {
                icon: <Clock size={22} className="text-primary" />,
                titulo: 'Mismo Horario que el Gym',
                desc: 'Atención durante todo el horario de apertura de cada sucursal. Sin citas previas.',
              },
              {
                icon: <Star size={22} className="text-primary" />,
                titulo: 'Asesoría Experta Gratis',
                desc: 'Nuestros asesores te ayudan a elegir el suplemento ideal según tu objetivo.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex gap-4 items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(220,38,38,0.15)]">
                  {item.icon}
                </div>
                <div>
                  <p className="text-white font-heading font-black text-sm mb-1">{item.titulo}</p>
                  <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORÍAS ────────────────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-16"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              Zona Fitness · Catálogo Completo
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
              NUESTRAS <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">CATEGORÍAS</span>
            </h2>
            <p className="text-white/50 text-sm mt-3 max-w-lg">
              Toca cualquier categoría para ver los productos disponibles.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {categorias.map((cat, i) => (
              <motion.div
                key={cat.nombre}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br cursor-pointer transition-all duration-300 ${cat.color} ${cat.border} ${cat.glow} ${categoriaActiva === i ? 'ring-2 ring-white/30' : ''}`}
                onClick={() => setCategoriaActiva(categoriaActiva === i ? null : i)}
              >
                <div className="p-4">
                  <div className="text-3xl mb-2">{cat.emoji}</div>
                  <p className="text-white font-heading font-black text-sm leading-tight mb-1">{cat.nombre}</p>
                  <p className="text-white/45 text-[11px] leading-snug mb-3">{cat.desc}</p>

                  <div className={`flex items-center gap-1 text-white/50 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${categoriaActiva === i ? 'opacity-0 h-0 mb-0' : 'opacity-100'}`}>
                    <span>Ver productos</span>
                    <ChevronRight size={10} />
                  </div>

                  <AnimatePresence>
                    {categoriaActiva === i && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-1.5 pt-1">
                          {cat.productos.map((p) => (
                            <div key={p} className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-primary shrink-0" />
                              <span className="text-white/70 text-[11px]">{p}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Glow borde inferior */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARCAS ────────────────────────────────────── */}
      <section className="py-12 md:py-20 border-y border-white/8 bg-white/[0.015]">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <p className="text-white/40 text-[10px] font-black tracking-[0.4em] uppercase mb-2">Marcas disponibles</p>
            <h3 className="text-2xl font-heading font-black text-white">
              LAS MEJORES <span className="text-primary drop-shadow-[0_0_12px_var(--color-primary)]">MARCAS</span>
            </h3>
          </motion.div>

          <div className="flex flex-wrap gap-2 justify-center">
            {marcas.map((marca, i) => (
              <motion.span
                key={marca}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="bg-white/[0.05] border border-white/12 rounded-full px-4 py-2 text-white/70 text-xs font-bold tracking-widest uppercase hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-200 cursor-default"
              >
                {marca}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUCURSALES CON TIENDA ──────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-14"
          >
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">
              Zona Fitness · Ubicaciones
            </p>
            <h2 className="text-4xl font-heading font-bold text-white">
              ENCUÉNTRANOS EN <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">TU SUCURSAL</span>
            </h2>
            <p className="text-white/50 text-sm mt-3 max-w-lg">
              La tienda está disponible dentro de todas las sucursales AESGYM. Sin excusas — compra tu suplemento al llegar al gym.
            </p>
          </motion.div>

          <div className="flex flex-col gap-2 md:gap-4 mb-10 md:mb-16">
            {sucursalesConTienda.map((suc, i) => (
              <motion.div
                key={suc}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-4 bg-white/[0.03] border border-white/8 rounded-xl px-5 py-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(220,38,38,0.2)]">
                  <MapPin size={14} className="text-primary" />
                </div>
                <span className="text-white font-semibold text-sm group-hover:text-primary transition-colors duration-200">{suc}</span>
                <div className="ml-auto">
                  <span className="text-[10px] text-primary/70 font-black tracking-widest uppercase bg-primary/10 border border-primary/20 rounded-full px-2.5 py-1">
                    Disponible
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Banner final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-br from-primary/12 via-black to-zinc-900 shadow-[0_0_50px_rgba(220,38,38,0.2)] p-8"
          >
            {/* Glows decorativos */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-primary/12 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-primary/8 blur-2xl pointer-events-none" />

            <div className="relative">
              <p className="text-primary text-[10px] font-black tracking-[0.4em] uppercase mb-3 drop-shadow-[0_0_6px_var(--color-primary)]">
                Zona Fitness Bolivia · Partner Oficial AESGYM
              </p>
              <h3 className="text-white font-heading font-black text-2xl md:text-3xl leading-tight mb-3">
                Tu suplemento ideal,<br />
                <span className="text-primary drop-shadow-[0_0_14px_var(--color-primary)]">a un paso del gym.</span>
              </h3>
              <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-md">
                Siguenos en Instagram para ver productos disponibles, precios, promociones exclusivas y novedades de las mejores marcas del mercado.
              </p>
              <div className="flex flex-col gap-3 max-w-sm">
                <a
                  href="https://www.instagram.com/zonafitness_bolivia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[#E1306C] to-[#833AB4] text-white font-black py-4 px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wider text-sm shadow-[0_4px_24px_rgba(225,48,108,0.35)]"
                >
                  <FaInstagram size={20} />
                  Seguir @zonafitness_bolivia
                </a>
                <a
                  href="https://wa.me/59176321802"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full border border-white/20 text-white font-bold py-4 px-6 rounded-xl hover:border-white/50 hover:bg-white/5 transition-all tracking-wider text-sm"
                >
                  <FaWhatsapp size={20} className="text-green-400" />
                  Consultar disponibilidad
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
