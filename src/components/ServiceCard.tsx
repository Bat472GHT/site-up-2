import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, link }) => {
  return (
    <div className="card group h-full flex flex-col">
      <div className="p-6 flex-grow">
        <div className="bg-primary-50 text-primary-700 p-3 rounded-md w-fit mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-primary-900 mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
      <div className="mt-auto border-t border-gray-100">
        <Link 
          to={link} 
          className="flex items-center justify-between p-6 text-primary-600 font-medium group-hover:text-primary-700 transition-colors"
        >
          En savoir plus
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;