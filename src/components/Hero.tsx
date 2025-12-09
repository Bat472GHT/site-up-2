import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  bgImage?: string;
  isHomepage?: boolean;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink = '/',
  secondaryCtaText,
  secondaryCtaLink = '/',
  bgImage = 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=1600',
  isHomepage = false
}) => {
  return (
    <section 
      className={`relative flex items-center ${
        isHomepage ? 'min-h-screen' : 'min-h-[60vh]'
      } pt-20 pb-16 overflow-hidden`}
    >
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-primary-950/70"></div>
      </div>
      
      {/* Content */}
      <div className="container relative z-10 pt-16 md:pt-0">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-white mb-4">{title}</h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">{subtitle}</p>
          
          {(ctaText || secondaryCtaText) && (
            <div className="flex flex-wrap gap-4">
              {ctaText && (
                <Link to={ctaLink} className="btn btn-accent">
                  {ctaText}
                </Link>
              )}
              {secondaryCtaText && (
                <Link to={secondaryCtaLink} className="btn btn-secondary group">
                  {secondaryCtaText}
                  <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;