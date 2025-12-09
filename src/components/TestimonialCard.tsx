import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  position: string;
  company: string;
  imgSrc?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  position,
  company,
  imgSrc,
}) => {
  return (
    <div className="card h-full p-8 flex flex-col">
      <Quote size={36} className="text-primary-300 mb-4" />
      <p className="italic text-gray-700 mb-6">{quote}</p>
      <div className="mt-auto flex items-center">
        {imgSrc && (
          <img 
            src={imgSrc} 
            alt={author} 
            className="w-12 h-12 rounded-full object-cover mr-4"
          />
        )}
        <div>
          <p className="font-medium text-primary-900">{author}</p>
          <p className="text-sm text-gray-600">{position}, {company}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;