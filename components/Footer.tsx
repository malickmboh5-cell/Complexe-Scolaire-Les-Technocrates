import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, GraduationCap } from 'lucide-react';
import { SCHOOL_NAME, SLOGAN, ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white border-t-4 border-school-gold mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Identity */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8 text-school-gold" />
              <h3 className="font-serif text-xl font-bold">{SCHOOL_NAME}</h3>
            </div>
            <p className="text-school-gold font-serif italic mb-4 text-lg">
              "{SLOGAN}"
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Formons les leaders de demain avec rigueur et passion. Un établissement dédié à l'excellence académique au cœur de Bamako.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-school-gold">Liens Rapides</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white hover:underline transition">Accueil</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white hover:underline transition">À Propos</Link></li>
              <li><Link to="/news" className="text-gray-300 hover:text-white hover:underline transition">Actualités</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white hover:underline transition">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-school-gold">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-school-gold shrink-0 mt-0.5" />
                <span className="text-gray-300">{ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-school-gold shrink-0" />
                <span className="text-gray-300">{CONTACT_PHONE}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-school-gold shrink-0" />
                <span className="text-gray-300">{CONTACT_EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {SCHOOL_NAME}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;