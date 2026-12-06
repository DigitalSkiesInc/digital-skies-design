import { Button } from '@/components/ui/button';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import druppImage from '@/assets/drupp.jpg.asset.json';
import ispSupportImage from '@/assets/isp-support.jpg.asset.json';
import poTraderImage from '@/assets/po-expert-trader.jpg.asset.json';
import shophubImage from '@/assets/shophub.jpg.asset.json';

const heroProjects = [
  { name: 'PO Expert Trader', image: '/assets/po-expert-trader.jpg', alt: 'PO Expert Trader mobile trading interface' },
  { name: 'ShopHub', image: '/assets/shophub.jpg', alt: 'ShopHub mobile marketplace interface' },
  { name: 'Drupp', image: '/assets/drupp.jpg', alt: 'Drupp ride-hailing app interface' },
  { name: 'Support automation for ISPs', image: '/assets/automated-support.jpg', alt: 'Internet provider support automation chat interface' },
];

export const Hero = () => (
  <section aria-labelledby="hero-title" className="overflow-hidden">
    <div className="container-wide grid gap-8 py-10 sm:py-12 lg:grid-cols-[1.35fr_.65fr] lg:items-end lg:gap-16 lg:py-12">
      <div>
        <p className="micro-label mb-5 text-primary">DigitalSkies · Software studio</p>
        <h1 id="hero-title" className="max-w-4xl font-display text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl lg:text-6xl">
          From a stubborn process or a new idea, to software that works.
        </h1>
      </div>
      <div className="max-w-lg pb-1 lg:justify-self-end">
        <p className="max-w-md text-lg leading-7 text-muted-foreground sm:text-xl">
          We design and build apps, web platforms, integrations and automation — for businesses that know what they need, and for those still working it out.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
            <a href="#contact">Discuss a project <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <a href="#work" className="inline-flex items-center gap-2 border-b border-foreground py-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">
            Explore our work <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>

    <div className="hero-project-grid border-y border-border">
      <div className="container-wide grid grid-cols-2 items-end gap-3 pt-8 sm:gap-5 sm:pt-12 lg:grid-cols-4 lg:gap-8 lg:pt-16">
        {heroProjects.map((project, index) => (
          <figure key={project.name} className={`flex min-w-0 flex-col items-center ${index % 2 === 1 ? 'pt-7 sm:pt-12' : ''}`}>
            <img
              src={project.image}
              alt={project.alt}
              loading="eager"
              className="aspect-[9/16] w-full max-w-[210px] border border-border bg-muted object-cover shadow-sm"
            />
            <figcaption className="w-full max-w-[210px] py-3 font-mono text-[10px] leading-4 text-muted-foreground sm:text-xs">
              {project.name}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);