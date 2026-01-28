import React, { useState, useEffect } from 'react';
import { Scissors } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-2 rounded-lg">
              <Scissors className="w-6 h-6 text-black" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">Primo Barber</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Avaliações
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Contato
            </button>
          </nav>

          <Button
            onClick={() => window.open('https://t.me/PrimoBarberBot', '_blank')}
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300 shadow-lg hover:shadow-yellow-500/50"
          >
            Agendar
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;