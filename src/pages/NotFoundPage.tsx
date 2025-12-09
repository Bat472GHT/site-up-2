import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <section className="min-h-screen bg-gray-50 pt-32 pb-16 flex items-center">
      <div className="container text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-primary-600 text-6xl md:text-8xl font-bold mb-6">404</div>
          <h1 className="text-3xl md:text-4xl font-semibold text-primary-900 mb-4">
            Page non trouvée
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            La page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center btn btn-primary"
          >
            <ArrowLeft size={18} className="mr-2" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;