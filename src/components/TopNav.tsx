import React from 'react';
import { motion } from 'motion/react';

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects', active: true },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Insights', href: '#insights' },
];

export function TopNav() {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-20 border-b border-outline-variant/10 bg-background/50 backdrop-blur-xl z-40 flex items-center justify-between px-8">
      <nav className="flex items-center gap-12">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`relative text-xs font-mono tracking-widest uppercase transition-all duration-300 ${
              item.active ? 'text-on-primary-container' : 'text-on-surface-variant/40 hover:text-on-surface-variant'
            }`}
          >
            {item.label}
            {item.active && (
              <motion.div
                layoutId="activeNav"
                className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary-container shadow-[0_0_10px_rgba(41,98,255,0.5)]"
              />
            )}
          </a>
        ))}
      </nav>

      <button className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary-container text-[10px] font-mono tracking-widest uppercase font-bold hover:shadow-[0_0_20px_rgba(41,98,255,0.3)] transition-all duration-300">
        Start a Project
      </button>
    </header>
  );
}
