import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { Target, Compass, Book, Award, Clock, User, Monitor, FlaskConical, School, Library } from 'lucide-react';
import { FACILITIES, LEADERSHIP_TEAM } from '../constants';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Banner */}
      <div className="bg-school-blue text-white py-24 text-center relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 L100 0 L100 100 Z" fill="white" />
            </svg>
         </div>
         <h1 className="relative z-10 font-serif text-4xl md:text-5xl font-bold">Qui sommes-nous ?</h1>
      </div>

      {/* Vision & Mission */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-school-gold">
            <div className="flex items-center gap-4 mb-4">
              <Compass className="h-10 w-10 text-school-blue" />
              <h2 className="font-serif text-2xl font-bold text-school-blue">Notre Vision</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Devenir l'établissement de référence au Mali, reconnu pour former des citoyens intègres, compétents et prêts à relever les défis du monde moderne grâce à une éducation holistique.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-school-blue">
             <div className="flex items-center gap-4 mb-4">
              <Target className="h-10 w-10 text-school-gold" />
              <h2 className="font-serif text-2xl font-bold text-school-blue">Notre Mission</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Offrir un enseignement de qualité accessible à tous, cultiver l'excellence académique et inculquer des valeurs morales solides dans un environnement sécurisé et stimulant.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Nos Valeurs" subtitle="Les piliers de notre éducation" />
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard 
              title="Travail" 
              icon={<Book className="h-8 w-8 text-white" />}
              text="L'effort constant et la rigueur sont les clés de tout accomplissement durable."
            />
            <ValueCard 
              title="Discipline" 
              icon={<Clock className="h-8 w-8 text-white" />}
              text="Le respect des règles et d'autrui forge le caractère et prépare à la vie citoyenne."
            />
            <ValueCard 
              title="Réussite" 
              icon={<Award className="h-8 w-8 text-white" />}
              text="L'aboutissement naturel de l'engagement personnel et de l'encadrement de qualité."
            />
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Équipe Dirigeante" />
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {LEADERSHIP_TEAM.map((member) => (
              <div key={member.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <img src={member.imageUrl} alt={member.name} className="w-full h-64 object-cover object-center" />
                <div className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-school-blue mb-1">{member.name}</h3>
                  <p className="text-school-gold font-semibold uppercase text-sm tracking-wide">{member.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
             <div className="inline-block bg-school-blue text-white px-8 py-4 rounded-full shadow-lg">
                <p className="text-lg font-serif">
                  Soutenus par une équipe de <span className="font-bold text-school-gold text-2xl">38</span> enseignants dévoués.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Notre Infrastructure" subtitle="Des équipements modernes pour un apprentissage optimal" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FACILITIES.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-6 text-center hover:border-school-gold transition-colors">
                <div className="mx-auto bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-school-blue">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-school-gold font-bold">{item.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ValueCard: React.FC<{ title: string; text: string; icon: React.ReactNode }> = ({ title, text, icon }) => (
  <div className="bg-gray-50 rounded-lg p-8 text-center border-b-4 border-school-gold hover:-translate-y-2 transition-transform duration-300">
    <div className="bg-school-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
      {icon}
    </div>
    <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600">{text}</p>
  </div>
);

// Helper to resolve icons from string names in constants
const getIcon = (name: string) => {
  switch (name) {
    case 'School': return <School className="w-8 h-8" />;
    case 'BookOpen': return <Library className="w-8 h-8" />; // Using Library icon for Library
    case 'FlaskConical': return <FlaskConical className="w-8 h-8" />;
    case 'Monitor': return <Monitor className="w-8 h-8" />;
    default: return <User className="w-8 h-8" />;
  }
};

export default About;