import { motion } from 'motion/react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b1326]/60 backdrop-blur-xl border-b border-white/5">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-20">
        <div className="text-2xl font-bold tracking-tighter text-white font-headline">
          Digital Architect
        </div>
        <div className="hidden md:flex items-center space-x-12">
          <a className="font-headline tracking-tight text-primary-container border-b-2 border-primary-container pb-1" href="#">Services</a>
          <a className="font-headline tracking-tight text-on-surface-variant hover:text-white transition-colors" href="#">Portfolio</a>
          <a className="font-headline tracking-tight text-on-surface-variant hover:text-white transition-colors" href="#">Contact</a>
        </div>
        <motion.button 
          whileHover={{ scale: 0.95 }}
          whileTap={{ scale: 0.9 }}
          className="bg-gradient-to-r from-primary-container to-on-secondary-container text-white px-6 py-2.5 rounded-xl font-headline font-bold"
        >
          Get a Quote
        </motion.button>
      </div>
    </nav>
  );
}
