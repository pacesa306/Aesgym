import React from 'react';
import { motion } from 'framer-motion';

const TOTAL_TIENDAS = 7;

export default function SucursalesPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-6 md:px-16">
          <div className="text-center mb-16 md:mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4 drop-shadow-[0_0_18px_rgba(255,255,255,0.45)]"
            >
              NUESTRAS <span className="text-primary drop-shadow-[0_0_18px_rgba(220,38,38,0.7)]">TIENDAS</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-lg"
            >
              Bolivia Fitness cuenta con {TOTAL_TIENDAS} puntos de venta en Santa Cruz de la Sierra.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: TOTAL_TIENDAS }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="aspect-square rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.1)] hover:shadow-[0_0_32px_rgba(220,38,38,0.25)] hover:border-primary/30 transition-all duration-300"
              >
                <span className="text-primary font-heading font-black text-5xl drop-shadow-[0_0_18px_rgba(220,38,38,0.6)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
