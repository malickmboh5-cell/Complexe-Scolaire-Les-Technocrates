import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { NEWS_DATA } from '../constants';
import { Calendar } from 'lucide-react';

const News: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Actualités & Événements" subtitle="Restez informés de la vie scolaire" />

        <div className="space-y-12">
          {NEWS_DATA.map((item, index) => (
            <div 
              key={item.id} 
              className={`group flex flex-col md:flex-row gap-8 bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Image Side */}
              <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
              </div>

              {/* Content Side */}
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-school-gold font-bold uppercase tracking-wider text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{item.date}</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-school-blue mb-4 group-hover:text-school-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {item.description}
                </p>
                <div>
                   <button className="text-school-blue font-bold group-hover:text-school-gold transition-colors border-b-2 border-transparent group-hover:border-school-gold flex items-center gap-1">
                     Lire la suite <span className="transform group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;