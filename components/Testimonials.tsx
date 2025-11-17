
import React from 'react';

const TestimonialCard: React.FC<{ quote: string; author: string; city: string }> = ({ quote, author, city }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col h-full">
        <div className="flex-grow">
            <p className="text-gray-600 italic">"{quote}"</p>
        </div>
        <div className="mt-6">
            <p className="font-bold text-blue-700">{author}</p>
            <p className="text-sm text-gray-500">{city}</p>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const testimonials = [
        {
            quote: "Il Dr. Zadro è un professionista eccezionale. Empatico, attento e molto preparato. Mi ha messo subito a mio agio e ha risolto il mio problema con grande competenza. Consigliatissimo!",
            author: "Maria Rossi",
            city: "Portogruaro"
        },
        {
            quote: "Finalmente un dentista di cui fidarsi. Spiega ogni passaggio con pazienza e chiarezza. Lo studio è moderno e accogliente. L'esperienza è stata ottima, dal primo contatto alla fine del trattamento.",
            author: "Luca Bianchi",
            city: "Tricesimo"
        },
        {
            quote: "Grande professionalità e gentilezza. Ho apprezzato molto l'approccio minimamente invasivo e l'attenzione al dettaglio. Il risultato è stato perfetto, al di sopra delle mie aspettative.",
            author: "Giulia Verdi",
            city: "Udine"
        }
    ];

    return (
        <section id="testimonials" className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Pazienti Soddisfatti
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        La vostra fiducia è la mia più grande ricompensa.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
