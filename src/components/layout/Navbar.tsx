import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);


  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0D0E0C]/90 backdrop-blur-xl border-b border-[#30332D]/70 py-3.5 shadow-xl'
          : 'bg-[#0D0E0C]/40 backdrop-blur-sm py-5 sm:py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand / Studio Monogram & Name */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-base sm:text-lg font-display font-medium tracking-tight text-[#F5F5EF] hover:text-[#C7F36B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px]"
        >
          <span className="w-2 h-2 rounded-full bg-[#C7F36B] group-hover:scale-125 transition-transform duration-200 shadow-[0_0_8px_rgba(199,243,107,0.6)]" />
          <span className="tracking-tight">NAWARAJ KARKI</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.label}
                to={link.href}
                className={`relative py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px] ${
                  active
                    ? 'text-[#C7F36B] font-semibold'
                    : 'text-[#9B9E95] hover:text-[#F5F5EF]'
                }`}
              >
                <span>{link.label}</span>
                {/* Active indicator underline with smooth layout animation */}
                {active && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C7F36B]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Contact CTA Button using Distinctive Button System */}
        <div className="hidden sm:flex items-center gap-4">
          <Button
            variant="primary"
            size="sm"
            arrow="up-right"
            to="/contact"
            aria-label="Contact Nawaraj Karki"
          >
            Let’s Talk
          </Button>
        </div>

        {/* Mobile Menu Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 text-[#9B9E95] hover:text-[#F5F5EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Refined Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 z-50 bg-[#0D0E0C]/98 backdrop-blur-2xl flex flex-col justify-between px-6 py-6"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#30332D]">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 text-base font-display font-medium text-[#F5F5EF]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
                  <span>NAWARAJ KARKI</span>
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  type="button"
                  aria-label="Close menu"
                  className="p-2 text-[#9B9E95] hover:text-[#F5F5EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 mt-8" aria-label="Mobile Navigation">
                {navLinks.map((link, idx) => {
                  const active = isActive(link.href);

                  return (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-3.5 px-3 flex items-center justify-between border-b border-[#30332D]/40 transition-colors ${
                        active
                          ? 'text-[#C7F36B] bg-[#171916]/60 font-semibold'
                          : 'text-[#9B9E95] hover:text-[#F5F5EF]'
                      }`}
                    >
                      <span className="text-xl font-display">{link.label}</span>
                      <span className="text-xs font-mono text-[#C7F36B]">0{idx + 1}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#30332D]">
              <Button
                variant="primary"
                size="lg"
                arrow="up-right"
                to="/contact"
                className="w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Let’s Talk
              </Button>

              <div className="text-[11px] font-mono text-center text-[#9B9E95] tracking-wider uppercase">
                DEVELOPER & PRODUCT BUILDER · NEPAL
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
