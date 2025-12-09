import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LightbulbIcon, 
  LineChart, 
  Briefcase, 
  Leaf, 
  Shield, 
  Zap, 
  BarChart3, 
  Building2
} from 'lucide-react';
import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';

const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: <LightbulbIcon size={28} />,
      title: "Audit énergétique",
      description: "Analyse complète de vos installations et de vos consommations pour identifier les sources d'économies potentielles.",
      features: [
        "Analyse détaillée des factures et des contrats",
        "Étude des équipements et de leur utilisation",
        "Identification des opportunités d'optimisation",
        "Rapport complet avec recommandations priorisées",
      ]
    },
    {
      icon: <LineChart size={28} />,
      title: "Optimisation des contrats",
      description: "Revue et négociation de vos contrats d'énergie pour obtenir les meilleures conditions tarifaires.",
      features: [
        "Analyse comparative des offres du marché",
        "Négociation avec les fournisseurs",
        "Aide à la sélection du contrat le plus adapté",
        "Suivi et vérification des factures",
      ]
    },
    {
      icon: <Shield size={28} />,
      title: "Accompagnement réglementaire",
      description: "Mise en conformité avec les réglementations énergétiques et environnementales en vigueur.",
      features: [
        "Veille réglementaire personnalisée",
        "Diagnostic de conformité",
        "Plan d'action pour la mise en conformité",
        "Accompagnement dans les démarches administratives",
      ]
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Performance énergétique",
      description: "Amélioration de l'efficacité énergétique de vos installations et processus pour réduire vos consommations.",
      features: [
        "Étude des systèmes énergétiques",
        "Recommandations d'optimisation technique",
        "Accompagnement dans la mise en œuvre",
        "Suivi des performances et ajustements",
      ]
    },
    {
      icon: <Leaf size={28} />,
      title: "Transition écologique",
      description: "Développement de stratégies pour réduire votre empreinte carbone et améliorer votre image écoresponsable.",
      features: [
        "Bilan carbone et analyse d'impact",
        "Stratégie de transition énergétique",
        "Intégration des énergies renouvelables",
        "Communication environnementale",
      ]
    },
    {
      icon: <Building2 size={28} />,
      title: "Management de l'énergie",
      description: "Mise en place de systèmes de management de l'énergie pour suivre et optimiser vos consommations en continu.",
      features: [
        "Implémentation de la norme ISO 50001",
        "Formation des équipes",
        "Outils de suivi et de reporting",
        "Accompagnement à la certification",
      ]
    },
  ];

  const sectors = [
    {
      name: "Industrie",
      description: "Optimisation des processus industriels et réduction des coûts énergétiques pour améliorer la compétitivité.",
      image: "https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      name: "Commerce & Distribution",
      description: "Solutions adaptées aux magasins et centres commerciaux pour réduire les dépenses énergétiques.",
      image: "https://images.pexels.com/photos/3962293/pexels-photo-3962293.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      name: "Tertiaire & Bureaux",
      description: "Création d'espaces de travail économes en énergie et confortables pour les collaborateurs.",
      image: "https://images.pexels.com/photos/4481327/pexels-photo-4481327.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      name: "Santé & Établissements publics",
      description: "Accompagnement des structures publiques dans leur transition énergétique et réglementaire.",
      image: "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=1600"
    }
  ];

  return (
    <>
      <Hero 
        title="Nos services d'optimisation énergétique"
        subtitle="Des solutions adaptées aux besoins spécifiques de votre entreprise pour réduire vos coûts et votre impact environnemental."
        bgImage="https://images.pexels.com/photos/374898/pexels-photo-374898.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      {/* Services Overview */}
      <section id="services-overview" className="pt-20 pb-10 bg-white">
        <div className="container">
          <div className="section-heading">
            <h2>Nos solutions d'expertise énergétique</h2>
            <p>Un accompagnement complet pour optimiser votre performance énergétique</p>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                id={service.title.toLowerCase().replace(/\s+/g, '-')}
                className="card p-0 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 h-full">
                  <div className="bg-primary-900 text-white p-8 flex flex-col justify-center">
                    <div className="bg-white/10 p-4 rounded-md w-fit mb-6">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
                    <p className="text-gray-200 mb-6">{service.description}</p>
                    <Link 
                      to="/rendez-vous" 
                      className="mt-auto inline-flex items-center text-accent-300 hover:text-accent-200 transition-colors font-medium"
                    >
                      Prendre rendez-vous
                      <Zap size={16} className="ml-2" />
                    </Link>
                  </div>
                  <div className="col-span-2 p-8">
                    <h4 className="text-xl font-medium text-primary-800 mb-4">Caractéristiques</h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Zap size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Sectors */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="section-heading">
            <h2>Nos secteurs d'intervention</h2>
            <p>Une expertise adaptée à tous les secteurs d'activité</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sectors.map((sector, index) => (
              <div key={index} className="card p-0 overflow-hidden group h-full">
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                  <div className="h-64 md:h-auto overflow-hidden">
                    <img 
                      src={sector.image} 
                      alt={sector.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <h3 className="text-xl font-semibold text-primary-900 mb-3">{sector.name}</h3>
                    <p className="text-gray-600">{sector.description}</p>
                    <Link 
                      to="/contact" 
                      className="mt-4 inline-flex items-center text-primary-600 hover:text-primary-700 transition-colors font-medium"
                    >
                      En savoir plus
                      <Zap size={16} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-primary-900 mb-6">Notre méthodologie</h2>
              <p className="text-lg mb-6">
                Nous suivons une approche structurée et éprouvée pour garantir des résultats concrets 
                et mesurables pour votre entreprise.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Analyse initiale</h3>
                    <p className="text-gray-600">
                      Évaluation complète de votre situation énergétique actuelle, incluant l'analyse des factures, 
                      des contrats et des installations.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Diagnostic détaillé</h3>
                    <p className="text-gray-600">
                      Identification des inefficacités et des opportunités d'amélioration à travers 
                      des audits et des mesures précises.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Plan d'action personnalisé</h3>
                    <p className="text-gray-600">
                      Élaboration d'une stratégie sur mesure avec des recommandations priorisées 
                      en fonction de leur impact et de leur rentabilité.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">Mise en œuvre et suivi</h3>
                    <p className="text-gray-600">
                      Accompagnement dans l'implémentation des solutions et suivi régulier 
                      pour mesurer les progrès et ajuster la stratégie si nécessaire.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-first md:order-last">
              <img 
                src="https://images.pexels.com/photos/3182783/pexels-photo-3182783.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Notre méthodologie" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="container text-center">
          <h2 className="text-white mb-6">Prêt à optimiser votre consommation énergétique ?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Prenez rendez-vous dès aujourd'hui pour un diagnostic initial gratuit et découvrez 
            comment nos services peuvent vous aider à réduire vos coûts énergétiques.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/rendez-vous" className="btn bg-accent-500 text-white hover:bg-accent-600">
              Prendre rendez-vous
            </Link>
            <Link to="/contact" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;