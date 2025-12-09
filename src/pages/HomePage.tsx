import React from 'react';
import { Link } from 'react-router-dom';
import { LightbulbIcon, LineChart, Briefcase, Leaf, Shield, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import StatsSection from '../components/StatsSection';
import TestimonialCard from '../components/TestimonialCard';

const HomePage: React.FC = () => {
  const services = [
    {
      icon: <LightbulbIcon size={24} />,
      title: 'Audit énergétique',
      description: 'Analyse complète de vos consommations et identification des opportunités d\'optimisation énergétique.',
      link: '/services'
    },
    {
      icon: <LineChart size={24} />,
      title: 'Optimisation des contrats',
      description: 'Revue et négociation de vos contrats d\'énergie pour obtenir les meilleures conditions tarifaires.',
      link: '/services'
    },
    {
      icon: <Shield size={24} />,
      title: 'Accompagnement réglementaire',
      description: 'Mise en conformité avec les réglementations énergétiques et environnementales en vigueur.',
      link: '/services'
    },
    {
      icon: <Leaf size={24} />,
      title: 'Transition écologique',
      description: 'Stratégies pour réduire votre empreinte carbone et améliorer votre image écoresponsable.',
      link: '/services'
    }
  ];

  const testimonials = [
    {
      quote: "Grâce à Energix Consulting, nous avons réduit nos coûts énergétiques de 27% tout en améliorant notre empreinte environnementale. Un partenaire précieux pour notre entreprise.",
      author: "Sophie Martin",
      position: "Directrice Générale",
      company: "IndusTech SA"
    },
    {
      quote: "L'expertise d'Energix nous a permis d'optimiser nos contrats d'électricité et de gaz, générant des économies significatives dès la première année. Leur accompagnement est à la fois professionnel et personnalisé.",
      author: "Jean Dupont",
      position: "Responsable Financier",
      company: "Groupe Horizon"
    },
    {
      quote: "Une équipe réactive et compétente qui nous a guidés efficacement dans notre transition énergétique. Les résultats ont dépassé nos attentes.",
      author: "Marie Durand",
      position: "Directrice Développement Durable",
      company: "EcoSolutions"
    }
  ];

  return (
    <>
      <Hero 
        title="Optimisez votre consommation énergétique"
        subtitle="Nous accompagnons les entreprises pour réduire leurs coûts énergétiques et améliorer leur performance environnementale."
        ctaText="Prendre rendez-vous"
        ctaLink="/rendez-vous"
        secondaryCtaText="Découvrir nos services"
        secondaryCtaLink="/services"
        bgImage="https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=1600"
        isHomepage={true}
      />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/3762873/pexels-photo-3762873.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Consultants en énergie" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="animate-slide-up">
              <h2 className="text-primary-900 mb-6">Experts en conseil énergétique depuis 2010</h2>
              <p className="text-lg mb-6">
                Energix Consulting est un cabinet de conseil indépendant spécialisé dans l'optimisation des coûts énergétiques pour les professionnels.
              </p>
              <p className="mb-8">
                Notre mission : vous aider à maîtriser vos dépenses énergétiques tout en améliorant votre impact environnemental. Nos experts vous accompagnent dans toutes les étapes de votre transition énergétique, de l'audit initial jusqu'à la mise en œuvre des solutions.
              </p>
              <Link to="/a-propos" className="btn btn-primary">
                En savoir plus sur nous
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="section-heading">
            <h2>Nos services</h2>
            <p>Des solutions sur mesure pour optimiser votre performance énergétique</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                link={service.link}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn btn-primary">
              Tous nos services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="section-heading">
            <h2>Notre approche</h2>
            <p>Un processus éprouvé en 4 étapes pour maximiser votre efficacité énergétique</p>
          </div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-primary-100 transform -translate-x-1/2"></div>
            
            {/* Process Steps */}
            <div className="space-y-12 md:space-y-0 relative">
              {/* Step 1 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center mb-12 relative">
                <div className="md:text-right pr-0 md:pr-12">
                  <div className="hidden md:block absolute right-0 top-1/2 w-4 h-4 rounded-full bg-primary-600 transform -translate-y-1/2 translate-x-2 z-10"></div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">ÉTAPE 1</span>
                  <h3 className="text-2xl font-semibold text-primary-900 mb-3">Audit & Diagnostic</h3>
                  <p className="text-gray-600">
                    Analyse complète de vos installations, contrats et consommations pour identifier les potentiels d'économie.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pl-12">
                  <div className="bg-primary-50 rounded-lg p-6">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Revue des factures énergétiques</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Analyse des consommations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Inspection des équipements</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Step 2 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center mb-12 relative md:rtl">
                <div className="md:text-right pl-0 md:pl-12">
                  <div className="hidden md:block absolute left-0 top-1/2 w-4 h-4 rounded-full bg-primary-600 transform -translate-y-1/2 -translate-x-2 z-10"></div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">ÉTAPE 2</span>
                  <h3 className="text-2xl font-semibold text-primary-900 mb-3">Recommandations</h3>
                  <p className="text-gray-600">
                    Élaboration d'un plan d'action personnalisé avec des solutions techniques et contractuelles adaptées.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pr-12">
                  <div className="bg-primary-50 rounded-lg p-6">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Plan d'optimisation tarifaire</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Solutions techniques prioritaires</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Analyse coûts-bénéfices</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Step 3 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center mb-12 relative">
                <div className="md:text-right pr-0 md:pr-12">
                  <div className="hidden md:block absolute right-0 top-1/2 w-4 h-4 rounded-full bg-primary-600 transform -translate-y-1/2 translate-x-2 z-10"></div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">ÉTAPE 3</span>
                  <h3 className="text-2xl font-semibold text-primary-900 mb-3">Mise en œuvre</h3>
                  <p className="text-gray-600">
                    Accompagnement dans l'implémentation des solutions retenues et négociation avec les fournisseurs.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pl-12">
                  <div className="bg-primary-50 rounded-lg p-6">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Renégociation des contrats</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Coordination des interventions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Validation des installations</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Step 4 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center relative md:rtl">
                <div className="md:text-right pl-0 md:pl-12">
                  <div className="hidden md:block absolute left-0 top-1/2 w-4 h-4 rounded-full bg-primary-600 transform -translate-y-1/2 -translate-x-2 z-10"></div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">ÉTAPE 4</span>
                  <h3 className="text-2xl font-semibold text-primary-900 mb-3">Suivi & Optimisation</h3>
                  <p className="text-gray-600">
                    Mesure des résultats et ajustements continus pour maximiser les économies sur le long terme.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pr-12">
                  <div className="bg-primary-50 rounded-lg p-6">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Monitoring des consommations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Rapports trimestriels</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={18} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>Optimisations continues</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="container">
          <div className="section-heading">
            <h2 className="text-white">Ce que disent nos clients</h2>
            <p className="text-gray-300">Découvrez les témoignages de nos clients satisfaits</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                position={testimonial.position}
                company={testimonial.company}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent-500 text-white">
        <div className="container text-center">
          <h2 className="text-white mb-6">Prêt à réduire vos coûts énergétiques ?</h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Prenez rendez-vous dès aujourd'hui pour découvrir comment nous pouvons vous aider à optimiser votre consommation énergétique et réduire vos coûts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/rendez-vous" className="btn bg-white text-accent-600 hover:bg-gray-100">
              Prendre rendez-vous
            </Link>
            <Link to="/contact" className="btn border-2 border-white text-white hover:bg-white/10">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;