import React from 'react';
import { Award, Users, TrendingUp, Star } from 'lucide-react';
import { aboutData } from '../mockData';

const About = () => {
  const iconMap = {
    0: TrendingUp,
    1: Users,
    2: Award,
    3: Star
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block mb-4 px-4 py-2 bg-yellow-400/10 rounded-full border border-yellow-400/30 text-yellow-400 font-semibold text-sm tracking-wide">
              NOSSA HISTÓRIA
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {aboutData.title}
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              {aboutData.description}
            </p>
            <div className="bg-yellow-400/10 border-l-4 border-yellow-400 p-6 rounded-r-lg">
              <p className="text-gray-200 italic leading-relaxed">
                {aboutData.mission}
              </p>
            </div>
          </div>

          {/* Right Content - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {aboutData.stats.map((stat, index) => {
              const Icon = iconMap[index];
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2 group"
                >
                  <div className="bg-yellow-400/10 w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:bg-yellow-400/20 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-yellow-400" />
                  </div>
                  <div className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Info Banner */}
        <div className="mt-20 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Tradição e Modernidade em Perfeita Harmonia
          </h3>
          <p className="text-lg text-black/80 max-w-3xl mx-auto">
            Combinamos técnicas tradicionais de barbearia com as tendências mais modernas do mercado, garantindo um resultado excepcional em cada atendimento.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;