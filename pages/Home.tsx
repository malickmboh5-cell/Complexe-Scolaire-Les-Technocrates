import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, UserCheck, TrendingUp, Smile, Quote } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { STATS_DATA, TESTIMONIALS, SLOGAN, SCHOOL_NAME } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/schoolbuilding/1920/1080" 
            alt="École" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-school-blue/80 mix-blend-multiply"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {SCHOOL_NAME}
          </h1>
          <p className="font-serif text-2xl md:text-3xl text-school-gold italic mb-10 tracking-wide">
            {SLOGAN}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-school-gold text-school-blue font-bold py-3 px-8 rounded-full shadow-lg hover:bg-white hover:scale-105 transition-all duration-300"
            >
              Contactez-nous
            </Link>
            <Link 
              to="/about" 
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-white hover:text-school-blue transition-all duration-300"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader title="Bienvenue" centered={false} />
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Depuis sa fondation, le Complexe Scolaire Les Technocrates s'est engagé à fournir une éducation d'excellence, forgeant l'esprit critique et la discipline chez nos élèves.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Notre mission est de préparer la prochaine génération de leaders maliens à travers un programme rigoureux, ancré dans nos valeurs fondamentales de travail et de réussite. Nous croyons en chaque enfant et nous nous efforçons de révéler leur plein potentiel.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-school-gold/20 rounded-lg transform rotate-3"></div>
              <img 
                src="https://picsum.photos/seed/welcome/800/600" 
                alt="Vue de l'école" 
                className="relative rounded-lg shadow-xl w-full object-cover h-80 md:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Nos Forces" subtitle="Pourquoi choisir Les Technocrates ?" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StrengthCard 
              icon={<UserCheck className="w-10 h-10 text-white" />} 
              title="Enseignants Qualifiés" 
              description="Une équipe pédagogique expérimentée et dévouée."
            />
            <StrengthCard 
              icon={<BookOpen className="w-10 h-10 text-white" />} 
              title="Soutien Personnalisé" 
              description="Un suivi individuel pour garantir la progression de chacun."
            />
            <StrengthCard 
              icon={<TrendingUp className="w-10 h-10 text-white" />} 
              title="Taux de Réussite Élevé" 
              description="Des résultats aux examens nationaux qui parlent d'eux-mêmes."
            />
            <StrengthCard 
              icon={<Smile className="w-10 h-10 text-white" />} 
              title="Cadre Stimulant" 
              description="Un environnement sain propice à l'épanouissement."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-school-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS_DATA.map((stat) => (
              <div key={stat.id} className="p-4">
                <div className="text-4xl md:text-5xl font-bold text-school-gold mb-2 font-serif">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm md:text-base uppercase tracking-wider font-semibold opacity-90">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Témoignages" subtitle="Ce que disent nos parents et anciens élèves" />
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-gray-50 p-8 rounded-xl shadow-md border-l-4 border-school-gold relative">
                <Quote className="absolute top-4 right-4 text-gray-200 h-10 w-10" />
                <p className="text-gray-700 italic mb-6 relative z-10">"{t.text}"</p>
                <div>
                  <h4 className="font-bold text-school-blue">{t.name}</h4>
                  <span className="text-sm text-gray-500 uppercase">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const StrengthCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group">
    <div className="w-16 h-16 bg-school-blue rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-school-gold transition-colors duration-300">
      {icon}
    </div>
    <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default Home;