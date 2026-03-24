import React from 'react';
import { motion } from 'motion/react';

export function CTA() {
  return (
    <section className="py-32 px-8 lg:px-16 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="flex-1 space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter text-on-primary-container"
          >
            Ready to Blueprint <br />
            Your Legacy?
          </motion.h2>
          <p className="text-on-surface-variant/60 text-xl leading-relaxed font-light max-w-xl">
            Let's build a digital foundation that doesn't just keep up, but defines the future of your industry.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <button className="px-12 py-6 rounded-2xl bg-primary-container text-on-primary-container font-headline font-bold text-lg hover:shadow-[0_0_40px_rgba(41,98,255,0.4)] transition-all duration-300">
            Get a Quote
          </button>
          <button className="px-12 py-6 rounded-2xl border border-outline-variant/30 text-on-primary-container font-headline font-bold text-lg hover:bg-surface-container-highest transition-all duration-300">
            Schedule Call
          </button>
        </div>
      </div>
    </section>
  );
}
