import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroAnimation() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('gym-intro-shown');
    if (!hasShown) {
      setShow(true);
      sessionStorage.setItem('gym-intro-shown', 'true');
      
      const timer = setTimeout(() => {
        setShow(false);
      }, 2600);
      
      return () => clearTimeout(timer);
    }
    return () => {};
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-5">
            {/* Foto del logo */}
            <motion.img
              src="/hero-cover.jpg"
              alt="AESGYM Bodybuilding"
              className="w-48 sm:w-56 object-contain select-none"
              initial={{ opacity: 0, scale: 0.88, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Texto AESGYM BOLIVIA */}
            <motion.div 
              className="flex items-center gap-3 font-heading font-black text-3xl md:text-5xl uppercase"
              initial={{ opacity: 0, scale: 0.85, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.15em" }}
              transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            >
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                  className="block text-white"
                >
                  AESGYM
                </motion.span>
              </div>
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                  className="block gold-gradient-text"
                >
                  BOLIVIA
                </motion.span>
              </div>
            </motion.div>
            
            <motion.div 
              className="h-[2px] bg-primary/70"
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeInOut" }}
            />
            
            <motion.p
              className="text-gray-400 text-xs tracking-[0.3em] uppercase text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              BODYBUILDING · DISCIPLINA · RESULTADOS
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
