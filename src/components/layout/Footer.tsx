import { ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container-wide grid gap-10 py-12 sm:py-14 md:grid-cols-[1.1fr_.9fr_.8fr] md:gap-12">
      <div>
        <a href="#top" className="font-display text-2xl font-bold">Digital<span className="text-primary">Skies</span></a>
        <p className="mt-4 max-w-sm leading-7 text-secondary-foreground/60">Custom software for businesses with a problem to solve or an idea to build.</p>
      </div>

      <div>
        <h2 className="micro-label mb-4 text-secondary-foreground/50">Sections</h2>
        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-3">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-secondary-foreground/75 transition-colors hover:text-primary">{link.label}</a>
          ))}
        </nav>
      </div>

      <div>
        <h2 className="micro-label mb-4 text-secondary-foreground/50">Contact</h2>
        <a href="mailto:info@digitalskies-tech.com" className="inline-flex items-center gap-2 text-sm text-secondary-foreground/75 transition-colors hover:text-primary">
          info@digitalskies-tech.com <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
        <a href="tel:+254729993774" className="mt-3 block text-sm text-secondary-foreground/75 transition-colors hover:text-primary">+254 729 993774</a>
        <a href="https://wa.me/254729993774" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-secondary-foreground/75 transition-colors hover:text-primary">WhatsApp</a>
      </div>
    </div>

    <div className="border-t border-secondary-foreground/15">
      <div className="container-wide flex flex-col gap-3 py-5 text-xs text-secondary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} DigitalSkies</p>
        <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-secondary-foreground">Back to top ↑</a>
      </div>
    </div>
  </footer>
);
