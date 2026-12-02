import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav aria-label="Main navigation" className="container-wide flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-xl font-bold text-foreground" onClick={closeMenu}>
          Digital<span className="text-primary">Skies</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </div>

        <Button asChild size="default" className="hidden h-10 rounded-none px-4 shadow-none md:inline-flex">
          <a href="#contact">Discuss a project <ArrowUpRight aria-hidden="true" /></a>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-wide flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="py-3 text-base text-foreground" onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <Button asChild size="lg" className="mt-2 h-11 rounded-none shadow-none">
              <a href="#contact" onClick={closeMenu}>Discuss a project <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
