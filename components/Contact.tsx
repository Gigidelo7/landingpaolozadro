
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contatti" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Contatti e Appuntamenti
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Compila il form per richiedere un appuntamento o contattami direttamente.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Richiedi un Appuntamento</h3>
            <form action="#" method="POST" className="space-y-6">
              <div>
                <label htmlFor="name" className="sr-only">Nome e Cognome</label>
                <input type="text" name="name" id="name" required className="block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Nome e Cognome" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input type="email" name="email" id="email" required className="block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Email" />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Telefono</label>
                <input type="tel" name="phone" id="phone" className="block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Telefono (Opzionale)" />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Messaggio</label>
                <textarea name="message" id="message" rows={4} required className="block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Messaggio"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Invia Richiesta
                </button>
              </div>
            </form>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Recapiti Diretti</h3>
            <p className="text-gray-600 mb-6">Per urgenze o comunicazioni veloci, usa i seguenti canali:</p>
            <div className="space-y-4">
              <a href="https://wa.me/393703676677" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-lg font-medium text-white bg-green-500 hover:bg-green-600 py-3 px-6 rounded-full transition-colors duration-300">
                <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20"><path d="M18 2a2 2 0 00-2-2H4a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V2zM7.5 14.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm3 5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm3 5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1z"></path></svg>
                Chatta su WhatsApp
              </a>
               <a href="https://www.linkedin.com/in/paolo-zadro-a993bab5/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-lg font-medium text-white bg-blue-700 hover:bg-blue-800 py-3 px-6 rounded-full transition-colors duration-300">
                <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                Profilo LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
