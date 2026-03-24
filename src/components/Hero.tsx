import React from 'react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative pt-40 pb-24 px-8 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-12">
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-mono tracking-[0.5em] text-primary-container uppercase mb-6 font-bold"
          >
            Engineered Excellence
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-headline text-6xl md:text-8xl lg:text-[120px] font-black leading-[0.85] tracking-tighter text-on-primary-container mb-8 flex flex-col"
          >
            <span>BUILT TO</span>
            <span className="bg-gradient-to-r from-primary-container via-tertiary to-primary-container bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-flow">
              OUTPERFORM
            </span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:max-w-md pt-12"
        >
          <p className="text-on-surface-variant/60 text-lg leading-relaxed font-light">
            We don't just build websites. We architect high-performance digital infrastructure where engineering precision meets aesthetic brilliance.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 flex items-center gap-8">
        <span className="text-[10px] font-mono tracking-widest text-on-surface-variant/40 uppercase">Filter by sector:</span>
        <div className="flex flex-wrap gap-4">
          {['All Projects', 'Fintech', 'E-commerce', 'SaaS', 'Enterprise'].map((sector, i) => (
            <button
              key={sector}
              className={`px-6 py-2 rounded-full text-[10px] font-mono tracking-widest uppercase transition-all duration-300 border ${
                i === 0 
                  ? 'bg-primary-container border-primary-container text-on-primary-container shadow-[0_0_15px_rgba(41,98,255,0.3)]' 
                  : 'bg-surface-container-highest/30 border-outline-variant/10 text-on-surface-variant/60 hover:border-primary-container/40 hover:text-on-surface-variant'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
