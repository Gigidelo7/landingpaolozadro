
import React from 'react';

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
    <h3 className="text-xl font-bold text-blue-700 mb-3">{title}</h3>
    <div className="text-gray-600 space-y-2">{children}</div>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="chi-sono" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Chi Sono
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Un percorso di formazione continua per offrire cure d'eccellenza.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InfoCard title="Profilo Professionale">
            <p><strong>Nome:</strong> Paolo Zadro</p>
            <p><strong>Titolo:</strong> Medico Odontoiatra Freelance</p>
            <p><strong>Località:</strong> Portogruaro, Veneto, Italia</p>
            <p><strong>Network:</strong> 500+ collegamenti su LinkedIn</p>
          </InfoCard>

          <InfoCard title="Formazione Universitaria">
            <p><strong>Laurea in Odontoiatria e Protesi Dentaria</strong><br/>Universidade do Porto (2016-2021)</p>
            <p><strong>Laurea in Igiene Dentale</strong><br/>Università degli Studi di Trieste (2007-2010)</p>
            <p><strong>Diploma:</strong> Maturità Scientifica</p>
          </InfoCard>
          
          <InfoCard title="Formazione Avanzata">
            <p><strong>Master in Implantologia e Parodontologia</strong> (dal 2023)</p>
            <p><strong>Corso di perfezionamento in chirurgia orale</strong> (2021)</p>
            <p>Numerosi corsi di aggiornamento in endodonzia e protesi.</p>
          </InfoCard>
        </div>
        <div className="mt-12 bg-blue-50 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">La Mia Filosofia</h3>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            "Credo in un approccio basato sull'empatia e l'ascolto del paziente. La mia passione per il sorriso si unisce a un costante aggiornamento professionale per garantire le migliori cure, utilizzando tecnologie moderne e tecniche minimamente invasive."
            </p>
        </div>
      </div>
    </section>
  );
};

export default About;
