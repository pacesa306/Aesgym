import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ShootingStar({ direction = 'ltr', top, startDelay = 0.15 }: { direction?: 'ltr' | 'rtl'; top: string; startDelay?: number }) {
  const isLtr = direction === 'ltr';
  const delay = startDelay;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left: 0, width: '100%' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.0, delay, times: [0, 0.08, 0.85, 1] }}
    >
      <motion.div
        style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
        initial={{ x: isLtr ? '-5%' : '105%' }}
        animate={{ x: isLtr ? '105%' : '-5%' }}
        transition={{ duration: 0.85, delay, ease: [0.2, 0.8, 0.6, 1] }}
      >
        {/* Trail — points away from head based on direction */}
        {!isLtr && (
          <div style={{
            width: 180, height: 3, borderRadius: 4,
            background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.8))',
            filter: 'blur(0.5px)', flexShrink: 0,
          }} />
        )}
        {/* Star head */}
        <div style={{
          width: 10, height: 10, borderRadius: '50%',
          background: 'white', flexShrink: 0,
          boxShadow: '0 0 6px 3px white, 0 0 16px 6px rgba(255,255,255,0.6), 0 0 30px 10px rgba(255,255,255,0.25)',
        }} />
        {isLtr && (
          <div style={{
            width: 180, height: 3, borderRadius: 4,
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.8))',
            filter: 'blur(0.5px)', flexShrink: 0,
          }} />
        )}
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
      }, 3600);
      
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
          {/* First pass */}
          <ShootingStar direction="ltr" top="calc(50% - 70px)" startDelay={0.15} />
          <ShootingStar direction="rtl" top="calc(50% + 70px)" startDelay={0.15} />
          {/* Second pass — reversed directions */}
          <ShootingStar direction="rtl" top="calc(50% - 70px)" startDelay={1.7} />
          <ShootingStar direction="ltr" top="calc(50% + 70px)" startDelay={1.7} />

          {/* Spinning logo — appears with second star pass */}
          <motion.img
            src="/logo-bodybuilding.jpg"
            alt="AESGYM Bodybuilding"
            className="absolute pointer-events-none"
            style={{ top: 'calc(50% - 180px)', left: '50%', width: 110, height: 110, objectFit: 'contain', translateX: '-50%' }}
            initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], rotate: 360, scale: [0.6, 1, 1, 0.6] }}
            transition={{ duration: 1.6, delay: 1.7, ease: 'easeInOut', times: [0, 0.2, 0.8, 1] }}
          />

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
