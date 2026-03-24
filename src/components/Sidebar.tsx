import React from 'react';
import { LayoutGrid, Terminal, BookOpen, Mail } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutGrid, label: 'PORTFOLIO', active: true },
  { icon: Terminal, label: 'TECH STACK', active: false },
  { icon: BookOpen, label: 'CASE STUDIES', active: false },
  { icon: Mail, label: 'CONTACT', active: false },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-outline-variant/20 bg-background/50 backdrop-blur-xl z-50 hidden lg:flex flex-col p-8">
      <div className="mb-12">
        <h1 className="font-headline text-xl font-bold tracking-tighter text-on-primary-container">
          DIGITAL ARCHITECT
        </h1>
        <p className="text-[10px] font-mono tracking-[0.2em] text-primary/40 mt-1 uppercase">
          High-end web consultancy
        </p>
      </div>

      <nav className="space-y-6">
        <p className="text-[10px] font-mono tracking-[0.2em] text-primary/40 uppercase mb-4">
          SYSTEM
        </p>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={`#${item.label.toLowerCase().replace(' ', '-')}`}
            className={cn(
              "flex items-center gap-4 group transition-all duration-300",
              item.active ? "text-primary-container" : "text-on-surface-variant/60 hover:text-on-surface-variant"
            )}
          >
            <div className={cn(
              "p-2 rounded-lg transition-all duration-300",
              item.active ? "bg-primary-container/10 shadow-[0_0_15px_rgba(41,98,255,0.2)]" : "bg-transparent group-hover:bg-surface-container-highest/50"
            )}>
              <item.icon size={18} />
            </div>
            <span className="text-xs font-mono tracking-widest uppercase">{item.label}</span>
            {item.active && (
              <div className="ml-auto w-1 h-4 bg-primary-container rounded-full" />
            )}
          </a>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-outline-variant/10">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-highest/30 border border-outline-variant/10">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          <span className="text-[10px] font-mono tracking-wider text-on-surface-variant/40 uppercase">
            Systems Operational
          </span>
        </div>
      </div>
    </aside>
  );
}
