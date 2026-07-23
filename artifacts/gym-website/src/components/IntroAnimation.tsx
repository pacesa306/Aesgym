import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ShootingStar() {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top: 'calc(50% - 80px)', left: 0, width: '100%' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.0, delay: 0.05, times: [0, 0.1, 0.85, 1] }}
    >
      <motion.div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
        }}
        initial={{ x: '-10%' }}
        animate={{ x: '110%' }}
        transition={{ duration: 0.9, delay: 0.05, ease: [0.2, 0.8, 0.6, 1] }}
      >
        {/* Rainbow trail */}
        <div
          style={{
            width: 180,
            height: 3,
            borderRadius: 4,
            background:
              'linear-gradient(to right, transparent, violet, indigo, blue, cyan, green, yellow, orange, red)',
            opacity: 0.85,
            filter: 'blur(0.5px)',
          }}
        />
        {/* Star head */}
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: 'white',
            boxShadow:
              '0 0 6px 3px white, 0 0 14px 6px rgba(255,200,100,0.9), 0 0 28px 10px rgba(255,100,200,0.5)',
            flexShrink: 0,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function IntroAnimation() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('gym-intro-shown');
    if (!hasShown) {
      setShow(true);
      sessionStorage.setItem('gym-intro-shown', 'true');
      
      const timer = setTimeout(() => {
        setShow(false);
      }, 2200);
      
      return () => clearTimeout(timer);
    }
    return () => {};
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <ShootingStar />

          <div className="flex flex-col items-center gap-6">
            <motion.div 
              className="flex items-center gap-3 font-heading font-black text-3xl md:text-5xl uppercase"
              initial={{ opacity: 0, scale: 0.85, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.15em" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                  className="block text-white"
                >
                  AESGYM
                </motion.span>
              </div>
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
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
              transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
            />
            
            <motion.p
              className="text-gray-400 text-xs tracking-[0.3em] uppercase text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              BODYBUILDING · DISCIPLINA · RESULTADOS
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
