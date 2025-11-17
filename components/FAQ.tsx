
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Cosa devo portare alla mia prima visita?",
      answer: "Per la sua prima visita, la preghiamo di portare un documento d'identità valido, la tessera sanitaria e un elenco di eventuali farmaci che sta assumendo. Se possiede radiografie recenti, porti anche quelle."
    },
    {
      question: "Ogni quanto dovrei fare un controllo dentistico?",
      answer: "Raccomandiamo un controllo di routine e una pulizia professionale ogni sei mesi per mantenere una salute orale ottimale e prevenire problemi futuri."
    },
    {
      question: "Accettate la mia assicurazione sanitaria?",
      answer: "Collaboriamo con molte delle principali compagnie assicurative. La invitiamo a contattare la segreteria con i dettagli della sua polizza per verificare la copertura."
    },
    {
      question: "Quali metodi di pagamento accettate?",
      answer: "Accettiamo pagamenti in contanti, carte di credito/debito e offriamo la possibilità di pagamenti rateali tramite finanziarie convenzionate. Per maggiori dettagli, non esiti a chiedere."
    },
    {
        question: "Cosa devo fare in caso di emergenza odontoiatrica?",
        answer: "In caso di emergenza, come un forte dolore o un trauma dentale, contatti immediatamente i numeri di emergenza indicati nella sezione 'Dove Lavoro'. Faremo del nostro meglio per visitarla il prima possibile."
    }
  ];
  
  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Domande Frequenti
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Risposte alle domande più comuni per prepararti alla tua visita.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-4 md:p-8">
          <dl className="divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <div key={index} className="py-6">
                <dt>
                  <button
                    onClick={() => handleToggle(index)}
                    className="flex w-full items-start justify-between text-left text-gray-800"
                    aria-expanded={openIndex === index}
                  >
                    <span className="font-medium text-lg">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                      {openIndex === index ? (
                        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                        </svg>
                      ) : (
                        <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                        </svg>
                      )}
                    </span>
                  </button>
                </dt>
                <dd className={`mt-2 pr-12 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                  <p className="text-base text-gray-600 pt-2">{faq.answer}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
