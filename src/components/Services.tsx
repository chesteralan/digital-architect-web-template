import { Terminal, LayoutGrid, Cloud } from 'lucide-react';

const services = [
  {
    title: "Full-stack",
    description: "Robust backend architectures paired with reactive front-end systems. Built for speed, security, and scale.",
    icon: Terminal,
    bgColor: "bg-surface-container-high"
  },
  {
    title: "UI/UX",
    description: "Intuitive user journeys wrapped in high-end, architectural aesthetics. Design that converts and commands.",
    icon: LayoutGrid,
    bgColor: "bg-surface-container-highest"
  },
  {
    title: "Cloud",
    description: "Edge-optimized infrastructure and serverless deployments ensuring your product is globally available in milliseconds.",
    icon: Cloud,
    bgColor: "bg-surface-container-high"
  }
];

export function Services() {
  return (
    <section className="py-32 bg-surface-container-low relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-[0.3em] text-sm uppercase">Capabilities</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold mt-4 text-white">Engineered for Performance</h2>
          </div>
          <p className="text-on-surface-variant max-w-sm font-light leading-relaxed">
            Our specialized teams operate at the intersection of aesthetic brilliance and technical robustness.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`p-10 ${service.bgColor} rounded-xl hover:translate-y-[-8px] transition-transform duration-300 group cursor-pointer`}
            >
              <div className="w-14 h-14 rounded-lg bg-surface-container-highest flex items-center justify-center mb-8 group-hover:bg-primary-container transition-colors duration-300">
                <service.icon className="text-primary group-hover:text-white w-8 h-8" />
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4 text-white">{service.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
