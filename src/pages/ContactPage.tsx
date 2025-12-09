import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';

const ContactPage: React.FC = () => {
  const offices = [
    {
      city: "Paris",
      address: "123 Avenue de l'Énergie, 75008 Paris",
      phone: "+33 1 23 45 67 89",
      email: "paris@energix-consulting.fr",
      hours: "Lun - Ven: 9h - 18h"
    },
    {
      city: "Lyon",
      address: "45 Rue de l'Efficacité, 69002 Lyon",
      phone: "+33 4 56 78 90 12",
      email: "lyon@energix-consulting.fr",
      hours: "Lun - Ven: 9h - 18h"
    },
    {
      city: "Bordeaux",
      address: "78 Boulevard des Économies, 33000 Bordeaux",
      phone: "+33 5 67 89 01 23",
      email: "bordeaux@energix-consulting.fr",
      hours: "Lun - Ven: 9h - 18h"
    }
  ];

  return (
    <>
      <Hero 
        title="Contactez-nous"
        subtitle="Notre équipe est à votre disposition pour répondre à vos questions et vous accompagner dans vos projets."
        bgImage="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-semibold text-primary-900 mb-6">Envoyez-nous un message</h2>
              <ContactForm />
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-2xl font-semibold text-primary-900 mb-6">Nos coordonnées</h2>
              
              <div className="space-y-8">
                {offices.map((office, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-sm">
                    <h3 className="text-xl font-semibold text-primary-800 mb-4">
                      {office.city}
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin size={20} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>{office.address}</span>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Phone size={20} className="text-accent-500 flex-shrink-0 mt-1" />
                        <a 
                          href={`tel:${office.phone.replace(/\s/g, '')}`}
                          className="hover:text-primary-600 transition-colors"
                        >
                          {office.phone}
                        </a>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Mail size={20} className="text-accent-500 flex-shrink-0 mt-1" />
                        <a 
                          href={`mailto:${office.email}`}
                          className="hover:text-primary-600 transition-colors"
                        >
                          {office.email}
                        </a>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Clock size={20} className="text-accent-500 flex-shrink-0 mt-1" />
                        <span>{office.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-primary-50 rounded-lg border border-primary-100">
                <h3 className="text-xl font-semibold text-primary-900 mb-3">
                  Besoin d'une réponse rapide ?
                </h3>
                <p className="mb-4">
                  Notre équipe s'engage à vous répondre dans un délai de 24 heures ouvrées.
                </p>
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-primary-600" />
                  <a 
                    href="tel:+33123456789"
                    className="font-medium text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    +33 1 23 45 67 89
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12">
        <div className="container">
          <div className="section-heading">
            <h2>Nos bureaux</h2>
            <p>Retrouvez-nous dans toute la France</p>
          </div>
          
          <div className="aspect-[16/9] w-full rounded-lg overflow-hidden shadow-lg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.142047342144!2d2.371461776678157!3d48.870528171331206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e0941ef1dab%3A0xd6bb83d17a57d5c4!2sRue%20de%20Paris%2C%2075010%20Paris!5e0!3m2!1sfr!2sfr!4v1704796356211!5m2!1sfr!2sfr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }}
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte des bureaux Energix Consulting"
            ></iframe>
          </div>
        </div>
      </section>
      
      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="section-heading">
            <h2>Questions fréquentes</h2>
            <p>Trouvez rapidement des réponses à vos questions</p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Quels types d'entreprises accompagnez-vous ?</h3>
              <p>
                Nous accompagnons tous types d'entreprises, de la PME aux grands groupes, dans tous les secteurs d'activité : 
                industrie, tertiaire, commerce, santé, etc. Nos solutions sont adaptées à vos besoins spécifiques, 
                quelle que soit la taille de votre structure.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Quelles économies puis-je espérer réaliser ?</h3>
              <p>
                Les économies varient selon votre situation initiale, mais nos clients réalisent en moyenne 15 à 30% 
                d'économies sur leurs factures énergétiques. Nous établissons systématiquement un diagnostic 
                personnalisé pour évaluer votre potentiel d'économies.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Comment se déroule une mission de conseil ?</h3>
              <p>
                Notre approche commence par un diagnostic initial de votre situation énergétique, suivi de 
                recommandations personnalisées. Nous vous accompagnons ensuite dans la mise en œuvre des solutions 
                retenues et assurons un suivi régulier pour mesurer les résultats et optimiser en continu.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Proposez-vous des formations pour nos équipes ?</h3>
              <p>
                Oui, nous proposons des modules de formation adaptés à vos besoins pour sensibiliser et former 
                vos équipes aux bonnes pratiques énergétiques. Ces formations peuvent être intégrées à nos missions 
                de conseil ou proposées séparément.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent-500 text-white">
        <div className="container text-center">
          <h2 className="text-white mb-6">Prêt à optimiser votre consommation énergétique ?</h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Prenez rendez-vous dès aujourd'hui pour découvrir comment nous pouvons vous aider à réduire 
            vos coûts et améliorer votre performance énergétique.
          </p>
          <a 
            href="/rendez-vous" 
            className="btn bg-white text-accent-600 hover:bg-gray-100"
          >
            Prendre rendez-vous
          </a>
        </div>
      </section>
    </>
  );
};

export default ContactPage;