import React from 'react';

export function Footer() {
  return (
    <footer className="py-12 px-8 lg:px-16 border-t border-outline-variant/10 bg-background/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <h3 className="font-headline text-xl font-bold tracking-tighter text-on-primary-container">
            DIGITAL ARCHITECT
          </h3>
          <p className="text-[10px] font-mono tracking-widest text-on-surface-variant/40 uppercase">
            © 2024 Digital Architect. Built for the high-end web.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-8">
          {['Privacy Policy', 'Terms of Service', 'Github', 'LinkedIn'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] font-mono tracking-widest uppercase text-on-surface-variant/40 hover:text-on-primary-container transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
