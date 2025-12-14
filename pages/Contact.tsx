import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form data:", formState);
    setSubmitted(true);
    // Reset after 3 seconds for demo purposes
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <div className="bg-school-blue text-white py-16 text-center">
        <h1 className="font-serif text-4xl font-bold">Contactez-nous</h1>
        <p className="mt-4 text-lg text-school-lightGold">Une question ? Une demande d'inscription ? Nous sommes là pour vous.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info Side */}
          <div>
            <SectionHeader title="Nos Coordonnées" centered={false} />
            <div className="grid gap-8">
              <ContactCard 
                icon={<MapPin className="h-6 w-6 text-white" />} 
                title="Adresse" 
                content={ADDRESS}
                subContent="Bamako, Mali" 
              />
              <ContactCard 
                icon={<Phone className="h-6 w-6 text-white" />} 
                title="Téléphone" 
                content={CONTACT_PHONE} 
                subContent="Du Lundi au Vendredi"
              />
              <ContactCard 
                icon={<Mail className="h-6 w-6 text-white" />} 
                title="Email" 
                content={CONTACT_EMAIL} 
                subContent="Réponse sous 24h"
              />
               <ContactCard 
                icon={<Clock className="h-6 w-6 text-white" />} 
                title="Heures d'ouverture" 
                content="07h30 - 16h30" 
                subContent="Administration"
              />
            </div>

            {/* Simulated Map */}
            <div className="mt-12 bg-gray-200 h-64 rounded-xl overflow-hidden shadow-inner flex items-center justify-center border-2 border-white">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p>Carte Google Interactive</p>
                  <p className="text-sm">(Magnabougou, Bamako-Mali)</p>
                </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
             <SectionHeader title="Envoyez un message" centered={false} />
             
             {submitted ? (
               <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-6 text-center">
                 <h3 className="font-bold text-xl mb-2">Message envoyé !</h3>
                 <p>Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                   <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                   <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-school-gold focus:border-transparent outline-none transition"
                    placeholder="Votre nom"
                   />
                 </div>

                 <div>
                   <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse Email</label>
                   <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-school-gold focus:border-transparent outline-none transition"
                    placeholder="exemple@email.com"
                   />
                 </div>

                 <div>
                   <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                   <textarea 
                    id="message" 
                    name="message" 
                    rows={5}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-school-gold focus:border-transparent outline-none transition resize-none"
                    placeholder="Comment pouvons-nous vous aider ?"
                   ></textarea>
                 </div>

                 <div className="flex items-center gap-3">
                   <input type="checkbox" id="newsletter" className="h-4 w-4 text-school-blue focus:ring-school-gold border-gray-300 rounded" />
                   <label htmlFor="newsletter" className="text-sm text-gray-600">Recevoir une copie par email</label>
                 </div>

                 <button 
                  type="submit" 
                  className="w-full bg-school-blue text-white font-bold py-4 rounded-lg shadow-lg hover:bg-blue-800 transition-all duration-300 flex items-center justify-center gap-2"
                 >
                   <span>Envoyer le message</span>
                   <Send className="h-5 w-5" />
                 </button>
               </form>
             )}
          </div>

        </div>
      </div>
    </div>
  );
};

const ContactCard: React.FC<{ icon: React.ReactNode; title: string; content: string; subContent?: string }> = ({ icon, title, content, subContent }) => (
  <div className="flex items-start gap-4">
    <div className="bg-school-gold p-3 rounded-full shadow-md shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-serif font-bold text-gray-900">{title}</h4>
      <p className="text-school-blue font-medium text-lg">{content}</p>
      {subContent && <p className="text-gray-500 text-sm">{subContent}</p>}
    </div>
  </div>
);

export default Contact;