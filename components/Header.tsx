import React, { useState, useEffect } from 'react';
import { Menu, X, Truck, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Hizmetler', href: '#services' },
    { name: 'Kurumsal', href: '#about' },
    { name: 'Yorumlar', href: '#testimonials' },
    { name: 'İletişim', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'glass-effect shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary-600 text-white p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
            <Truck size={24} />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled || isMenuOpen ? 'text-slate-900' : 'text-white'}`}>
            ROTAREX
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-100'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#ai-quote"
            className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all hover:shadow-lg hover:scale-105 active:scale-95"
          >
            <Phone size={16} />
            Hemen Teklif Al
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-700 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X size={28} className={isScrolled ? 'text-slate-900' : 'text-white'} />
          ) : (
            <Menu size={28} className={isScrolled ? 'text-slate-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-effect border-t border-gray-100 shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
           {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-slate-800 font-medium py-2 hover:text-primary-600 border-b border-gray-100 last:border-0"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#ai-quote"
             onClick={() => setIsMenuOpen(false)}
            className="w-full text-center bg-primary-600 text-white py-3 rounded-xl font-bold mt-2"
          >
            Teklif İste
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;