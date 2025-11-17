
import React from 'react';

const LocationCard: React.FC<{
  name: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  emergency?: string;
}> = ({ name, address, city, phone, whatsapp, emergency }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
    <div className="p-6">
      <h3 className="text-2xl font-bold text-blue-800">{name}</h3>
      <p className="mt-2 text-gray-600">{address},<br />{city}</p>
      <div className="mt-4 space-y-2">
        <p className="flex items-center">
          <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
          <a href={`tel:${phone}`} className="text-gray-700 hover:text-blue-600">{phone}</a>
        </p>
        <p className="flex items-center">
          <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M18 2a2 2 0 00-2-2H4a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V2zM7.5 14.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm3 5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm3 5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1zm0-2.5h-1a.5.5 0 010-1h1a.5.5 0 010 1z"></path></svg>
          <a href={`https://wa.me/${whatsapp.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-500">{whatsapp}</a>
        </p>
        {emergency && (
          <p className="flex items-center text-red-600">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            <strong>Emergenze:</strong>&nbsp;<a href={`tel:${emergency}`} className="hover:underline">{emergency}</a>
          </p>
        )}
      </div>
    </div>
  </div>
);

const Locations: React.FC = () => {
  return (
    <section id="dove-lavoro" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Dove Lavoro
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Due sedi a vostra disposizione per la massima comodità.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <LocationCard 
            name="Odontoiatria Dinamica"
            address="Viale Trieste 146"
            city="Portogruaro (VE)"
            phone="0421 273510"
            whatsapp="370 367 6677"
          />
          <LocationCard 
            name="CV Dental Clinic"
            address="Via dei Caduti 27/2"
            city="Tricesimo (UD)"
            phone="0432 1636851"
            whatsapp="348 0468679"
            emergency="348 0468679"
          />
        </div>
        <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps/d/embed?mid=1yA-x_7-I0T-s9V0f-HlV7qjYtXo&ehbc=2E312F"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mappa Sedi Dr. Paolo Zadro"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Locations;
