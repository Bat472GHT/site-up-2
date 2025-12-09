import React from 'react';
import Hero from '../components/Hero';

const LegalPage: React.FC = () => {
  return (
    <>
      <Hero 
        title="Mentions légales & Politique de confidentialité"
        subtitle="Informations légales et règles de protection des données personnelles"
        bgImage="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">Mentions légales</h2>
            
            <div className="prose max-w-none">
              <h3>Éditeur du site</h3>
              <p>
                <strong>Energix Consulting</strong><br />
                Société par Actions Simplifiée (SAS) au capital de 50 000 €<br />
                Siège social : 123 Avenue de l'Énergie, 75008 Paris<br />
                SIRET : 123 456 789 00012<br />
                RCS Paris B 123 456 789<br />
                TVA Intracommunautaire : FR12 123 456 789<br />
                Directeur de la publication : Alexandre Dubois
              </p>
              
              <h3>Hébergement</h3>
              <p>
                <strong>OVH SAS</strong><br />
                2 rue Kellermann<br />
                59100 Roubaix - France<br />
                Tél : +33 (0)8 99 70 17 61
              </p>
              
              <h3>Propriété intellectuelle</h3>
              <p>
                L'ensemble de ce site (structure, présentation, textes, images, photographies, etc.) constitue une œuvre protégée par la législation française et internationale relative à la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
              <p>
                La reproduction de tout ou partie de ce site sur un support électronique ou autre est formellement interdite sauf autorisation expresse d'Energix Consulting.
              </p>
              
              <h3>Limitation de responsabilité</h3>
              <p>
                L'utilisateur reconnaît avoir pris connaissance des présentes conditions d'utilisation et s'engage à les respecter. Energix Consulting ne saurait être tenu pour responsable des dommages directs ou indirects qui pourraient résulter de l'accès ou de l'utilisation du site, y compris l'inaccessibilité, les pertes de données, détériorations, destructions ou virus qui pourraient affecter l'équipement informatique de l'utilisateur.
              </p>
              <p>
                Energix Consulting se réserve le droit de modifier à tout moment les présentes conditions d'utilisation.
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">Politique de confidentialité</h2>
            
            <div className="prose max-w-none">
              <h3>Collecte des données personnelles</h3>
              <p>
                Energix Consulting collecte des informations personnelles lorsque vous utilisez notre site web, notamment lorsque vous :
              </p>
              <ul>
                <li>Remplissez un formulaire de contact</li>
                <li>Prenez rendez-vous en ligne</li>
                <li>Vous inscrivez à notre newsletter</li>
                <li>Postulez à une offre d'emploi</li>
              </ul>
              <p>
                Les informations collectées peuvent inclure votre nom, prénom, adresse email, numéro de téléphone, nom de l'entreprise, fonction, et toute autre information que vous choisissez de nous fournir.
              </p>
              
              <h3>Utilisation des données</h3>
              <p>
                Les données personnelles collectées sont utilisées pour :
              </p>
              <ul>
                <li>Répondre à vos demandes d'information</li>
                <li>Gérer vos rendez-vous</li>
                <li>Vous envoyer des informations sur nos services (si vous y avez consenti)</li>
                <li>Améliorer notre site web et nos services</li>
                <li>Respecter nos obligations légales et réglementaires</li>
              </ul>
              
              <h3>Conservation des données</h3>
              <p>
                Vos données personnelles sont conservées pour la durée nécessaire à la réalisation des finalités pour lesquelles elles ont été collectées, augmentée des délais légaux de prescription ou de conservation imposés par la législation applicable.
              </p>
              
              <h3>Droits des utilisateurs</h3>
              <p>
                Conformément à la réglementation applicable en matière de protection des données personnelles, vous disposez des droits suivants :
              </p>
              <ul>
                <li>Droit d'accès à vos données personnelles</li>
                <li>Droit de rectification des données inexactes</li>
                <li>Droit d'effacement de vos données</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit d'opposition au traitement</li>
                <li>Droit à la portabilité de vos données</li>
                <li>Droit de retirer votre consentement à tout moment</li>
                <li>Droit d'introduire une réclamation auprès d'une autorité de contrôle</li>
              </ul>
              <p>
                Pour exercer ces droits, vous pouvez nous contacter par email à <a href="mailto:dpo@energix-consulting.fr">dpo@energix-consulting.fr</a> ou par courrier à l'adresse suivante : Energix Consulting, Service DPO, 123 Avenue de l'Énergie, 75008 Paris.
              </p>
              
              <h3>Cookies</h3>
              <p>
                Notre site utilise des cookies pour améliorer votre expérience de navigation et nous permettre d'analyser le trafic du site. Vous pouvez configurer votre navigateur pour refuser les cookies ou être alerté lorsque des cookies sont envoyés.
              </p>
              
              <h3>Sécurité</h3>
              <p>
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre la perte, l'accès non autorisé, la divulgation, l'altération ou la destruction.
              </p>
              
              <h3>Modifications de notre politique de confidentialité</h3>
              <p>
                Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications entreront en vigueur dès leur publication sur notre site. Nous vous encourageons à consulter régulièrement cette page pour rester informé des mises à jour.
              </p>
              
              <h3>Contact</h3>
              <p>
                Pour toute question concernant cette politique de confidentialité, vous pouvez nous contacter à <a href="mailto:contact@energix-consulting.fr">contact@energix-consulting.fr</a>.
              </p>
              
              <p className="text-sm text-gray-500 mt-6">
                Dernière mise à jour : 1er avril 2025
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LegalPage;