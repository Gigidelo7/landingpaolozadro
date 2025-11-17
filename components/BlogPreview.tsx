
import React from 'react';

const BlogCard: React.FC<{ title: string; excerpt: string; imageUrl: string }> = ({ title, excerpt, imageUrl }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
    <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4">{excerpt}</p>
      <a href="#" className="font-semibold text-blue-600 hover:text-blue-800">Leggi di più →</a>
    </div>
  </div>
);

const BlogPreview: React.FC = () => {
  const articles = [
    {
      title: "Prevenzione: Il Segreto di un Sorriso Sano",
      excerpt: "Scopri le semplici abitudini quotidiane che possono fare la differenza per la salute della tua bocca.",
      imageUrl: "https://picsum.photos/seed/blog1/600/400"
    },
    {
      title: "Innovazione in Odontoiatria: Le Nuove Tecnologie",
      excerpt: "Dalla diagnostica 3D ai materiali biocompatibili, come la tecnologia sta cambiando il volto delle cure dentali.",
      imageUrl: "https://picsum.photos/seed/blog2/600/400"
    },
    {
      title: "Implantologia Guidata: Precisione e Sicurezza",
      excerpt: "Un approfondimento sulle tecniche implantari moderne che garantiscono risultati predicibili e meno invasivi.",
      imageUrl: "https://picsum.photos/seed/blog3/600/400"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Dal Mio Blog
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Approfondimenti, notizie e consigli per la cura del vostro sorriso.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <BlogCard key={index} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
