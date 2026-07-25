import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTiktok } from 'react-icons/fa';
import { branches } from '@/data/branches';

export default function RedesPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-6 md:px-16">
          <div className="mb-12 md:mb-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4"
            >
              REDES <span className="text-primary">SOCIALES</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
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
                className="bg-[#111] border border-white/80 rounded-2xl p-5 flex flex-col gap-4 shadow-[0_0_22px_rgba(255,255,255,0.45)] hover:shadow-[0_0_38px_rgba(255,255,255,0.75)] transition-all duration-300"
              >
                {/* Logo + nombre */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-800 shrink-0 border border-white/10">
                    {branch.cardImage
                      ? <img src={branch.cardImage} alt={branch.name} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs font-heading uppercase">GYM</div>
                    }
                  </div>
                  <p className="text-white font-heading font-bold text-base leading-tight">{branch.name}</p>
                </div>

                {/* Iconos de redes */}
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
