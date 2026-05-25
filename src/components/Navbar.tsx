import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Award, Sparkles } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ activePage, onPageChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll background listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'home', label: 'Home' },
    { key: 'properties', label: 'Properties' },
    { key: 'agents', label: 'Agents' },
    { key: 'gallery', label: 'Gallery' },
    { key: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (key: string) => {
    onPageChange(key);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md py-4 border-b border-[#e5e0d8]/10'
            : 'bg-transparent py-6'
        }`}
        id="luxury-navbar"
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Brand Logo - Elegance serif */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 border border-[#d4af37] flex items-center justify-center rounded-sm bg-black group-hover:bg-[#d4af37] transition-all duration-300">
              <span className="font-serif font-bold text-[#faf8f2] text-sm group-hover:text-black transition-all">L</span>
            </div>
            <div>
              <span className="font-serif text-[#faf8f2] text-lg font-semibold tracking-widest block uppercase leading-none">
                Luxe Estates
              </span>
              <span className="text-[9px] uppercase tracking-widest text-[#d4af37] block mt-0.5">
                Ultra-Luxury Real Estate
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-sans font-semibold">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => handleLinkClick(link.key)}
                className={`relative py-2 transition-colors cursor-pointer ${
                  activePage === link.key
                    ? 'text-[#d4af37]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {activePage === link.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#d4af37] rounded-full animate-draw-line" />
                )}
              </button>
            ))}
          </div>

          {/* Contact Advisor CTA / Hamburger toggler */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleLinkClick('contact')}
              className="hidden lg:flex items-center gap-2 py-2.5 px-5 border border-[#d4af37] bg-transparent text-[#d4af37] hover:bg-[#d4af37] hover:text-black text-[10px] font-semibold font-sans uppercase tracking-widest rounded-sm transition-all duration-300 cursor-pointer"
            >
              <span>Consult Advisor</span>
              <ArrowUpRight size={13} />
            </button>

            {/* Mobile Hamburger toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white bg-black/40 hover:bg-black/80 rounded-full border border-white/5 transition-all outline-none"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu Layer */}
      <div
        className={`fixed inset-0 bg-[#080808]/98 z-30 transition-all duration-500 flex flex-col justify-between p-8 pt-28 ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
        id="mobile-nav-drawer"
      >
        {/* Navigation list in drawer */}
        <div className="flex flex-col gap-6 text-xl font-serif text-center mt-10">
          {navLinks.map((link, idx) => (
            <button
              key={`mob-${link.key}`}
              onClick={() => handleLinkClick(link.key)}
              className={`py-3 tracking-widest uppercase transition-all ${
                activePage === link.key ? 'text-[#d4af37] font-semibold scale-105' : 'text-gray-400 hover:text-white'
              }`}
              style={{ transitionDelay: `${idx * 75}ms` }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Brand signature on drawer bottom */}
        <div className="text-center space-y-4">
          <button
            onClick={() => handleLinkClick('contact')}
            className="w-full max-w-xs py-4.5 bg-[#d4af37] text-black font-semibold text-xs tracking-widest uppercase rounded-sm inline-block mx-auto hover:bg-white transition-all shadow-lg"
          >
            Secure Private Advisory
          </button>
          
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-widest font-sans pt-6 border-t border-white/5">
            <Award size={12} className="text-[#d4af37]" />
            <span>Sotheby\'s Partner | Sotheby Certified</span>
          </div>
        </div>
      </div>
    </>
  );
}
