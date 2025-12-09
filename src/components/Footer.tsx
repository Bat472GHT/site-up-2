import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-950 text-white pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Zap size={28} className="text-accent-500" />
              <span className="text-lg font-heading font-bold">Energix Consulting</span>
            </Link>
            <p className="text-gray-300 mb-4">
              Experts en optimisation énergétique pour les professionnels depuis 2010.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-gray-300 hover:text-accent-500 transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/rendez-vous" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Rendez-vous
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Nos Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Audit énergétique
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Optimisation des contrats
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Accompagnement réglementaire
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Performance énergétique
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-500 transition-colors">
                  Transition écologique
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-accent-500 flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  123 Avenue de l'Énergie<br />75008 Paris, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-accent-500 flex-shrink-0" />
                <a href="tel:+33123456789" className="text-gray-300 hover:text-accent-500 transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-accent-500 flex-shrink-0" />
                <a href="mailto:contact@energix-consulting.fr" className="text-gray-300 hover:text-accent-500 transition-colors">
                  contact@energix-consulting.fr
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Energix Consulting. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link to="/mentions-legales" className="text-gray-400 hover:text-accent-500 text-sm transition-colors">
              Mentions légales
            </Link>
            <Link to="/mentions-legales" className="text-gray-400 hover:text-accent-500 text-sm transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;