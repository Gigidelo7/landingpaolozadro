
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold text-blue-800 tracking-tight">
              Dr. Paolo Zadro
            </h1>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-gray-700">
              Professionista del Sorriso
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto md:mx-0">
              Con passione, esperienza e la massima attenzione per ogni paziente, mi dedico a creare sorrisi sani e belli. Il vostro benessere è la mia priorità.
            </p>
            <div className="mt-8">
              <a
                href="#contatti"
                className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105"
              >
                Prenota una Visita
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-4 border-white"
              src="https://picsum.photos/400/400?grayscale"
              alt="Dr. Paolo Zadro"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
