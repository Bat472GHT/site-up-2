import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, TrendingUp, Clock } from 'lucide-react';
import Hero from '../components/Hero';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: <Award size={36} className="text-accent-500" />,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet, en combinant expertise technique et service client impeccable."
    },
    {
      icon: <Users size={36} className="text-accent-500" />,
      title: "Collaboration",
      description: "Nous travaillons main dans la main avec nos clients, en établissant une relation de confiance et de transparence."
    },
    {
      icon: <TrendingUp size={36} className="text-accent-500" />,
      title: "Innovation",
      description: "Nous intégrons les dernières innovations du secteur énergétique pour proposer des solutions d'avenir."
    },
    {
      icon: <Clock size={36} className="text-accent-500" />,
      title: "Engagement",
      description: "Nous nous engageons à accompagner nos clients sur le long terme dans leur transition énergétique."
    }
  ];

  const team = [
    {
      name: "Alexandre Dubois",
      position: "Directeur Général & Fondateur",
      bio: "Expert en stratégie énergétique avec plus de 15 ans d'expérience dans le conseil aux entreprises.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      name: "Julie Martin",
      position: "Directrice Technique",
      bio: "Ingénieure spécialisée en efficacité énergétique, Julie apporte son expertise technique à chaque projet.",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      name: "Thomas Legrand",
      position: "Responsable Commercial",
      bio: "Avec son approche consultative, Thomas aide nos clients à trouver les solutions les plus adaptées à leurs besoins.",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1600"
    }
  ];

  return (
    <>
      <Hero 
        title="À propos d'Energix Consulting"
        subtitle="Découvrez notre histoire, notre mission et les valeurs qui guident notre engagement pour votre performance énergétique."
        bgImage="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-primary-900 mb-6">Notre mission et notre vision</h2>
              <h3 className="text-xl font-semibold text-primary-700 mb-4">Mission</h3>
              <p className="mb-6">
                Accompagner les entreprises dans leur transition énergétique en leur fournissant des conseils experts 
                et des solutions sur mesure pour optimiser leur consommation d'énergie, réduire leurs coûts et minimiser 
                leur impact environnemental.
              </p>
              
              <h3 className="text-xl font-semibold text-primary-700 mb-4">Vision</h3>
              <p className="mb-6">
                Devenir le partenaire de référence des entreprises engagées dans une démarche d'excellence énergétique 
                et contribuer activement à l'émergence d'un modèle économique plus durable et responsable.
              </p>
              
              <Link to="/contact" className="btn btn-primary">
                Discuter de votre projet
              </Link>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Équipe Energix en réunion" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="section-heading">
            <h2>Notre histoire</h2>
            <p>Plus d'une décennie d'expertise au service de l'efficacité énergétique</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-primary-200 transform -translate-x-1/2"></div>
            
            {/* Timeline events */}
            <div className="space-y-12 relative">
              {/* 2010 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center relative">
                <div className="md:text-right md:pr-12">
                  <div className="hidden md:flex absolute right-0 top-1/2 w-8 h-8 rounded-full bg-primary-600 text-white justify-center items-center transform -translate-y-1/2 translate-x-4 z-10">
                    <span className="text-sm font-bold">1</span>
                  </div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">2010</span>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">Création d'Energix Consulting</h3>
                  <p className="text-gray-600">
                    Fondation de l'entreprise par Alexandre Dubois avec une vision claire : aider les entreprises à maîtriser leurs coûts énergétiques.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pl-12">
                  <img
                    src="https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Fondation d'Energix"
                    className="rounded-lg shadow-md w-full h-48 object-cover"
                  />
                </div>
              </div>
              
              {/* 2014 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center relative">
                <div className="md:pl-12 order-2">
                  <div className="hidden md:flex absolute left-0 top-1/2 w-8 h-8 rounded-full bg-primary-600 text-white justify-center items-center transform -translate-y-1/2 -translate-x-4 z-10">
                    <span className="text-sm font-bold">2</span>
                  </div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">2014</span>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">Expansion nationale</h3>
                  <p className="text-gray-600">
                    Ouverture de nouveaux bureaux à Lyon et Bordeaux pour accompagner notre croissance et servir nos clients dans toute la France.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pr-12 order-1">
                  <img
                    src="https://images.pexels.com/photos/1181304/pexels-photo-1181304.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Expansion d'Energix"
                    className="rounded-lg shadow-md w-full h-48 object-cover"
                  />
                </div>
              </div>
              
              {/* 2018 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center relative">
                <div className="md:text-right md:pr-12">
                  <div className="hidden md:flex absolute right-0 top-1/2 w-8 h-8 rounded-full bg-primary-600 text-white justify-center items-center transform -translate-y-1/2 translate-x-4 z-10">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">2018</span>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">Développement des services</h3>
                  <p className="text-gray-600">
                    Lancement de nouvelles offres incluant le conseil en transition écologique et l'accompagnement réglementaire.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pl-12">
                  <img
                    src="https://images.pexels.com/photos/3184660/pexels-photo-3184660.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Nouveaux services"
                    className="rounded-lg shadow-md w-full h-48 object-cover"
                  />
                </div>
              </div>
              
              {/* 2022 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center relative">
                <div className="md:pl-12 order-2">
                  <div className="hidden md:flex absolute left-0 top-1/2 w-8 h-8 rounded-full bg-primary-600 text-white justify-center items-center transform -translate-y-1/2 -translate-x-4 z-10">
                    <span className="text-sm font-bold">4</span>
                  </div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">2022</span>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">Innovation technologique</h3>
                  <p className="text-gray-600">
                    Investissement dans des outils d'analyse avancés pour offrir des diagnostics énergétiques de précision et des recommandations optimales.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pr-12 order-1">
                  <img
                    src="https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Innovation technologique"
                    className="rounded-lg shadow-md w-full h-48 object-cover"
                  />
                </div>
              </div>
              
              {/* 2025 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 items-center relative">
                <div className="md:text-right md:pr-12">
                  <div className="hidden md:flex absolute right-0 top-1/2 w-8 h-8 rounded-full bg-accent-500 text-white justify-center items-center transform -translate-y-1/2 translate-x-4 z-10">
                    <span className="text-sm font-bold">5</span>
                  </div>
                  <span className="inline-block text-sm font-semibold text-accent-500 mb-2">2025</span>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">Aujourd'hui et demain</h3>
                  <p className="text-gray-600">
                    Energix Consulting continue de croître et d'innover pour accompagner les entreprises face aux défis énergétiques et environnementaux actuels.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:pl-12">
                  <img
                    src="https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Energix aujourd'hui"
                    className="rounded-lg shadow-md w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="section-heading">
            <h2>Nos valeurs</h2>
            <p>Les principes qui guident nos actions au quotidien</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 rounded-lg bg-gray-50 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-primary-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="section-heading">
            <h2>Notre équipe</h2>
            <p>Des experts passionnés à votre service</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card overflow-hidden group">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-900 mb-1">{member.name}</h3>
                  <p className="text-accent-600 mb-4">{member.position}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-primary-50 rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-2">Rejoignez notre équipe</h3>
              <p className="text-gray-600">
                Nous sommes toujours à la recherche de talents passionnés par l'énergie et le développement durable.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary whitespace-nowrap">
              Voir nos offres d'emploi
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="container text-center">
          <h2 className="text-white mb-6">Prêt à collaborer avec nous ?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Découvrez comment notre expertise peut vous aider à optimiser votre consommation énergétique 
            et à réduire vos coûts tout en améliorant votre impact environnemental.
          </p>
          <Link to="/contact" className="btn bg-white text-primary-800 hover:bg-gray-100">
            Contactez-nous
          </Link>
        </div>
      </section>
    </>
  );
};

export default AboutPage;