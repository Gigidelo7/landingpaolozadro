
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold">Dr. Paolo Zadro</h3>
            <p className="mt-2 text-gray-400">Medico Odontoiatra</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Link Utili</h3>
            <ul className="mt-2 space-y-1">
              <li><a href="#chi-sono" className="text-gray-400 hover:text-white">Chi Sono</a></li>
              <li><a href="#servizi" className="text-gray-400 hover:text-white">Servizi</a></li>
              <li><a href="#dove-lavoro" className="text-gray-400 hover:text-white">Sedi</a></li>
              <li><a href="#contatti" className="text-gray-400 hover:text-white">Contatti</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Sedi</h3>
            <p className="mt-2 text-gray-400">Portogruaro (VE)</p>
            <p className="text-gray-400">Tricesimo (UD)</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Dr. Paolo Zadro. Tutti i diritti riservati.</p>
          <p className="text-sm mt-1">Privacy Policy / GDPR - P.IVA 1234567890</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
