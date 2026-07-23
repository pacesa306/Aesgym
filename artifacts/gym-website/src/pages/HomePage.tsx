import React from 'react';
import { motion } from 'framer-motion';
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

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ¿Quiénes somos? */}
      <section id="quienes-somos" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
              ¿QUIÉNES <span className="text-primary">SOMOS?</span>
            </h2>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              Somos una cadena de gimnasios apasionada por el culturismo y el bienestar físico y mental. Contamos con los mejores atletas de toda Bolivia y organizamos eventos a través de{' '}
              <span className="text-primary font-semibold">AESGYM Bolivia</span>.
            </p>
          </motion.div>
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
              Aprovecha nuestras promociones especiales por el mes patrio. ¡Inscríbete ahora y entrena con los mejores!
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto glass-card rounded-sm p-10 border border-primary/30 text-center"
          >
            <div className="text-primary font-heading font-black text-6xl mb-4">JULIO</div>
            <p className="text-white text-xl font-semibold mb-2">Mes Patrio — Ofertas Especiales</p>
            <p className="text-gray-400 mb-8">
              Consulta con tu sucursal más cercana las promociones vigentes para este mes. Planes especiales con descuentos exclusivos por fiestas patrias.
            </p>
            <a
              href="https://wa.me/59162239239"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-black font-bold py-3 px-8 rounded-sm hover:bg-white transition-colors tracking-wider text-sm"
            >
              <FaWhatsapp size={18} /> CONSULTAR PROMO
            </a>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
