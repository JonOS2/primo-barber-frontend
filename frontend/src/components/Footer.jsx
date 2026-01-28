import React from 'react';
import { Scissors, Instagram, Facebook, Send, MapPin, Phone, Mail } from 'lucide-react';
import { contactData } from '../mockData';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Top Border */}
      <div className="h-1 bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-400"></div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-2 rounded-lg">
                <Scissors className="w-6 h-6 text-black" />
              </div>
              <span className="text-2xl font-bold">Primo Barber</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Excelência em cortes masculinos e cuidados com a barba desde 2018.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => window.open(contactData.social.instagram, '_blank')}
                className="bg-gray-900 p-3 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={() => window.open(contactData.social.facebook, '_blank')}
                className="bg-gray-900 p-3 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button
                onClick={() => window.open(contactData.social.telegram, '_blank')}
                className="bg-gray-900 p-3 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300 hover:scale-110"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Galeria
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Avaliações
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Serviços
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>Corte Clássico</li>
              <li>Barba Completa</li>
              <li>Corte + Barba</li>
              <li>Tratamento Premium</li>
              <li>Acabamento</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Contato
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">{contactData.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">{contactData.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">{contactData.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Primo Barber. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-gray-500">
              <button className="hover:text-yellow-400 transition-colors duration-300">
                Política de Privacidade
              </button>
              <button className="hover:text-yellow-400 transition-colors duration-300">
                Termos de Uso
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;