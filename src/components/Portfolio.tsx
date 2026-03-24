import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, BarChart3, ShieldCheck } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'Nebula Trading Platform',
    description: 'The challenge was to build a real-time high-frequency trading interface that handles millions of transactions with zero lag. We implemented a custom WebSocket architecture and WASM-based rendering engine.',
    image: 'https://picsum.photos/seed/trading/1200/800',
    stats: [
      { label: 'Performance Increase', value: '300%' },
      { label: 'Latency Reduction', value: '0.02s' },
    ],
    tech: ['Rust', 'Next.js', 'WebAssembly', 'PostgreSQL'],
    reverse: false,
  },
  {
    id: '02',
    title: 'Aura Luxury Retail',
    description: 'A headless commerce transformation for an ultra-high-end fashion house. The goal was 100/100 Core Web Vitals while maintaining cinematic, high-resolution visual storytelling.',
    image: 'https://picsum.photos/seed/luxury/1200/800',
    stats: [
      { label: 'Downtime During Migration', value: '0%' },
    ],
    tech: ['Shopify Plus', 'Remix.run', 'Cloudflare Workers', 'Sanity CMS'],
    reverse: true,
  },
];

const gridProjects = [
  {
    category: 'Enterprise',
    title: 'Titan OS Interface',
    description: 'Scaling internal logistics for a global shipping giant using custom React component libraries.',
    tech: 'NEXTJS / D3.JS / GO',
    icon: Zap,
  },
  {
    category: 'SaaS',
    title: 'Vortex Analytics',
    description: 'Predictive AI-driven analytics dashboard for real-time supply chain monitoring.',
    tech: 'PYTHON / REACT / AWS',
    icon: BarChart3,
  },
  {
    category: 'Fintech',
    title: 'Vault Secure',
    description: 'Biometric-first authentication flow for a decentralized banking application.',
    tech: 'SWIFT / KOTLIN / NODE',
    icon: ShieldCheck,
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-32">
        {/* Featured Projects */}
        {projects.map((project) => (
          <div key={project.id} className={`flex flex-col lg:flex-row items-center gap-16 ${project.reverse ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1 relative group">
              <div className="absolute -top-12 -left-12 text-[120px] font-black text-on-surface-variant/5 select-none z-0">
                {project.id}
              </div>
              <div className="relative z-10 rounded-2xl overflow-hidden border border-outline-variant/10 shadow-2xl">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-6 left-6 flex gap-4">
                  {project.stats.map((stat) => (
                    <div key={stat.label} className="px-6 py-4 glass-morphism bg-surface-container-highest/40 rounded-xl border border-white/10">
                      <div className="text-2xl font-headline font-bold text-primary-container">{stat.value}</div>
                      <div className="text-[8px] font-mono tracking-widest uppercase text-on-surface-variant/60">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-8">
              <h2 className="font-headline text-5xl font-bold text-on-primary-container tracking-tight">
                {project.title}
              </h2>
              <p className="text-on-surface-variant/60 text-lg leading-relaxed font-light">
                {project.description}
              </p>
              
              <div className="space-y-4">
                <p className="text-[10px] font-mono tracking-widest text-on-surface-variant/40 uppercase">Technical Specs</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded bg-surface-container-highest/30 border border-outline-variant/10 text-[10px] font-mono tracking-wider text-on-surface-variant/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <a href="#" className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-on-primary-container group">
                View Case Study <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        ))}

        {/* Project Grid */}
        <div className="grid md:grid-cols-3 gap-8 pt-24">
          {gridProjects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-surface-container-highest/20 border border-outline-variant/10 hover:border-primary-container/30 transition-all duration-300 group"
            >
              <p className="text-[10px] font-mono tracking-widest text-primary-container uppercase mb-4 font-bold">
                {project.category}
              </p>
              <h3 className="font-headline text-2xl font-bold text-on-primary-container mb-4">
                {project.title}
              </h3>
              <p className="text-on-surface-variant/60 text-sm leading-relaxed mb-8">
                {project.description}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <span className="text-[10px] font-mono tracking-widest text-on-surface-variant/40 uppercase">
                  {project.tech}
                </span>
                <project.icon size={20} className="text-primary-container/40 group-hover:text-primary-container transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
