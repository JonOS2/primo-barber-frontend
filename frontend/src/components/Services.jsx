import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useServices } from '../hooks/useServices';

const TELEGRAM_URL = 'https://t.me/PrimoBarberBot';

const Services = () => {
  const { services, loading, error } = useServices();

  if (loading) {
    return (
      <section className="py-24 bg-white text-center">
        <p className="text-gray-600 text-lg">Carregando serviços...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-24 bg-white text-center">
        <p className="text-red-500 text-lg">
          Erro ao carregar serviços: {error}
        </p>
      </section>
    );
  }

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-4 px-4 py-2 bg-yellow-400/10 rounded-full border border-yellow-400/30 text-yellow-600 font-semibold text-sm tracking-wide">
            NOSSOS SERVIÇOS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Serviços Premium
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma experiência completa de cuidados masculinos com excelência e profissionalismo
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className="group overflow-hidden border-2 border-gray-200 hover:border-yellow-400 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white">
                    <span className="text-2xl font-bold">{service.price}</span>
                    <div className="flex items-center space-x-1 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-black mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                <Button
                  onClick={() => window.open(TELEGRAM_URL, '_blank')}
                  variant="outline"
                  className="w-full border-2 border-black text-black hover:bg-black hover:text-white group-hover:border-yellow-400 group-hover:bg-yellow-400 group-hover:text-black transition-all duration-300 font-semibold"
                >
                  Agendar
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">Não encontrou o que procura?</p>
          <Button
            onClick={() => window.open(TELEGRAM_URL, '_blank')}
            className="bg-black text-white hover:bg-yellow-400 hover:text-black transition-all duration-300 font-semibold px-8 py-6 text-lg"
          >
            Falar com Especialista
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
