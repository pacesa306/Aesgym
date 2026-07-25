import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { FaWhatsapp } from 'react-icons/fa';
import { branches } from '@/data/branches';

export default function PreciosPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-6 md:px-16">
          <div className="text-center mb-14 md:mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4"
            >
              PLANES DE <span className="text-primary">MEMBRESÍA</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-lg"
            >
              Elige la sucursal y el plan que mejor se adapte a ti.
            </motion.p>
          </div>

          <div className="flex flex-col gap-12 md:gap-20">
            {branches.map((branch, bi) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: bi * 0.05 }}
              >
                {/* Branch header */}
                <div className="flex items-center gap-4 mb-5 md:mb-8">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-800 border border-white/10 shrink-0">
                    {branch.cardImage && (
                      <img src={branch.cardImage} alt={branch.name} loading="lazy" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-heading font-bold text-lg leading-tight">{branch.name}</h3>
                    <p className="text-white/60 text-xs">{branch.address}</p>
                  </div>
                </div>

                {/* Plans grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-5 mb-4 md:mb-6">
                  {branch.plans.map((plan, i) => (
                    <motion.a
                      key={plan.name}
                      href={branch.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      className={`relative flex flex-col gap-1 rounded-lg p-4 border transition-all duration-200 bg-[#111] hover:bg-zinc-900
                        border-red-700/60 shadow-[0_0_14px_rgba(220,38,38,0.45)] hover:shadow-[0_0_28px_rgba(220,38,38,0.75)]
                        ${plan.highlight ? '!border-primary !shadow-[0_0_32px_rgba(220,38,38,0.9),0_0_8px_rgba(220,38,38,0.6)]' : ''}`}
                    >
                      {plan.highlight && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black tracking-wider px-3 py-0.5 rounded-full whitespace-nowrap shadow-lg">
                          MEJOR PRECIO
                        </span>
                      )}
                      {plan.tag && !plan.highlight && (
                        <span className="self-start bg-white/10 text-white/70 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm mb-1">
                          {plan.tag}
                        </span>
                      )}
                      <p className="text-xs font-semibold uppercase tracking-wider text-white">{plan.name}</p>
                      <p className="text-3xl font-heading font-black leading-none text-white">
                        {plan.price} <span className="text-lg font-bold">Bs.</span>
                      </p>
                      <p className="text-white/80 text-xs leading-snug mt-1">{plan.desc}</p>
                    </motion.a>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={branch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-primary text-black font-bold py-3 px-6 rounded-lg hover:bg-white transition-colors tracking-wider text-sm"
                >
                  <FaWhatsapp size={18} /> CONTACTAR POR WHATSAPP
                </a>

                {/* Divider */}
                {bi < branches.length - 1 && (
                  <div className="mt-12 md:mt-20 border-t border-white/8" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
