import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTiktok } from 'react-icons/fa';
import { Link } from 'wouter';
import { branches } from '@/data/branches';

export default function SucursalesPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Section 1 — Branch listing grid */}
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-6 md:px-16">
          <div className="text-center mb-16 md:mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4 drop-shadow-[0_0_18px_rgba(255,255,255,0.45)]"
            >
              NUESTRAS <span className="text-primary drop-shadow-[0_0_18px_rgba(220,38,38,0.7)]">SUCURSALES</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-lg"
            >
              Encuentra la sucursal más cercana y descubre nuestras instalaciones de primer nivel, diseñadas para potenciar tu entrenamiento.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {branches.map((branch, i) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/sucursales/${branch.id}`} className={`group block relative overflow-hidden rounded-sm ${branch.imageAspect} bg-black border-2 border-primary shadow-[0_0_14px_rgba(220,38,38,0.5)] hover:shadow-[0_0_26px_rgba(220,38,38,0.8)] transition-shadow duration-300`}>
                  {/* Card image or placeholder */}
                  {branch.cardImage ? (
                    <img
                      src={branch.cardImage}
                      alt={branch.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-900 flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
                      <span className="text-zinc-700 text-sm font-heading tracking-wider uppercase">Foto Sucursal</span>
                    </div>
                  )}
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 group-hover:from-black/95 transition-colors duration-500" />
                  
                  {/* Card content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    {/* Top: logo circle + branch name */}
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-full overflow-hidden border-2 border-white/20 bg-zinc-800 ${branch.accentGlow}`} />
                      <h3 className="text-xl font-heading font-bold text-white tracking-wide drop-shadow-lg">
                        {branch.name}
                      </h3>
                    </div>
                    {/* Bottom: address + hours + CTA */}
                    <div>
                      <div className="flex items-start gap-2 text-gray-300 text-sm mb-2 max-w-sm">
                        <MapPin className="text-primary shrink-0 mt-0.5" size={16} />
                        <span>{branch.address}</span>
                      </div>
                      <div className="flex items-start gap-2 text-gray-300 text-sm mb-4">
                        <Clock className="text-primary shrink-0 mt-0.5" size={16} />
                        <span>{branch.hours}</span>
                      </div>
                      <span className="inline-flex items-center gap-2 text-primary font-bold tracking-wider text-sm uppercase group-hover:gap-3 transition-all">
                        Ver Sucursal <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2 — Redes sociales por sucursal */}
      <section className="py-24 md:py-40 bg-[#080808]">
        <div className="container mx-auto px-6 md:px-16">
          <div className="mb-12 md:mb-20 text-center">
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
              Síguenos en redes para conocer promociones, horarios y novedades de cada sucursal.
            </motion.p>
          </div>

          <div className="flex flex-col gap-4 md:gap-7 max-w-2xl md:max-w-4xl mx-auto">
            {branches.map((branch, i) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-[#111] border border-white/80 rounded-2xl p-5 md:p-7 flex flex-col gap-4 md:gap-6 shadow-[0_0_22px_rgba(255,255,255,0.45)] hover:shadow-[0_0_38px_rgba(255,255,255,0.75)] transition-all duration-300"
              >
                {/* Top row: logo + name */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-800 shrink-0 border border-white/10">
                    {branch.cardImage ? (
                      <img src={branch.cardImage} alt={branch.name} loading="lazy" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs font-heading uppercase">GYM</div>
                    )}
                  </div>
                  <p className="text-white font-heading font-bold text-base leading-tight">{branch.name}</p>
                </div>

                {/* Social icons row */}
                <div className="flex items-center gap-3 flex-wrap">
                  {branch.instagramUrl && branch.instagramUrl !== '#' && (
                    <a href={branch.instagramUrl} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-full px-3 py-2 transition-colors">
                      <FaInstagram size={16} className="text-pink-400 shrink-0" />
                      <span className="text-gray-300 text-xs">{branch.instagramHandle}</span>
                    </a>
                  )}
                  {branch.facebookUrl && (
                    <a href={branch.facebookUrl} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-full px-3 py-2 transition-colors">
                      <FaFacebook size={16} className="text-blue-400 shrink-0" />
                      <span className="text-gray-300 text-xs">Facebook</span>
                    </a>
                  )}
                  {branch.tiktokUrl && (
                    <a href={branch.tiktokUrl} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-full px-3 py-2 transition-colors">
                      <FaTiktok size={16} className="text-white shrink-0" />
                      <span className="text-gray-300 text-xs">TikTok</span>
                    </a>
                  )}
                  <a href={branch.whatsappUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-full px-3 py-2 transition-colors">
                    <FaWhatsapp size={16} className="text-green-400 shrink-0" />
                    <span className="text-gray-300 text-xs">{branch.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}