import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Send } from 'lucide-react';
import { Button } from './ui/button';
import { contactData } from '../mockData';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-4 px-4 py-2 bg-yellow-400/10 rounded-full border border-yellow-400/30 text-yellow-400 font-semibold text-sm tracking-wide">
            ENTRE EM CONTATO
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Agende Seu Horário
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Faça seu agendamento de forma rápida e prática pelo nosso Telegram Bot
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                Informações de Contato
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-yellow-400 transition-colors duration-300">
                  <Phone className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Telefone</div>
                    <div className="text-gray-400">{contactData.phone}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-yellow-400 transition-colors duration-300">
                  <Mail className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <div className="text-gray-400">{contactData.email}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-yellow-400 transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Endereço</div>
                    <div className="text-gray-400">{contactData.address}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                Horário de Funcionamento
              </h3>
              <div className="space-y-3 bg-gray-800/50 rounded-lg border border-gray-700 p-6">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-300">{contactData.hours.weekdays}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-300">{contactData.hours.saturday}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-300">{contactData.hours.sunday}</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                Redes Sociais
              </h3>
              <div className="flex space-x-4">
                <button
                  onClick={() => window.open(contactData.social.instagram, '_blank')}
                  className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-yellow-400 hover:bg-yellow-400/10 transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-6 h-6 text-yellow-400" />
                </button>
                <button
                  onClick={() => window.open(contactData.social.facebook, '_blank')}
                  className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-yellow-400 hover:bg-yellow-400/10 transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="w-6 h-6 text-yellow-400" />
                </button>
                <button
                  onClick={() => window.open(contactData.social.telegram, '_blank')}
                  className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-yellow-400 hover:bg-yellow-400/10 transition-all duration-300 hover:scale-110"
                >
                  <Send className="w-6 h-6 text-yellow-400" />
                </button>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="flex items-center justify-center">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-12 text-center w-full max-w-md">
              <div className="bg-black/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-3xl font-bold text-black mb-4">
                Agende pelo Telegram
              </h3>
              <p className="text-black/80 mb-8 text-lg leading-relaxed">
                Use nosso bot inteligente para agendar seu horário de forma rápida, ver disponibilidade em tempo real e receber confirmações instantâneas.
              </p>
              <Button
                onClick={() => window.open(contactData.social.telegram, '_blank')}
                className="bg-black text-white hover:bg-gray-900 font-bold text-lg px-8 py-6 w-full transition-all duration-300 hover:scale-105 shadow-2xl"
              >
                Abrir Telegram Bot
                <Send className="ml-2 w-5 h-5" />
              </Button>
              <p className="text-black/60 text-sm mt-4">
                Disponível 24/7 para agendamentos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;