import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LegalNotice({ isOpen, onClose, type }) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // Lock background scroll
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'modal-overlay-active' : ''}`}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-container">
        <button className="modal-close-btn" onClick={onClose} aria-label="Fermer la fenêtre">
          <X size={20} />
        </button>

        <div className="modal-content">
          {type === 'legal' && (
            <>
              <h2>Mentions Légales</h2>
              
              <h3>1. Présentation de l'Association</h3>
              <p>
                Le présent site internet est édité par l'association <strong>Légumes & Cagettes Rebelles Annecy (LCR Annecy)</strong>, 
                association déclarée régie par la loi du 1er juillet 1901 et le décret du 16 août 1901.
              </p>
              <ul>
                <li><strong>SIREN :</strong> 921 512 687</li>
                <li><strong>SIRET :</strong> 921 512 687 00018</li>
                <li><strong>Numéro RNA (Répertoire National des Associations) :</strong> W741009139</li>
                <li><strong>Siège social :</strong> IAE Annecy-le-Vieux, 4 chemin de Bellevue, 74000 Annecy, France.</li>
                <li><strong>Courriel de contact :</strong> <a href="mailto:lcr.annecy@gmail.com" style={{ color: 'var(--color-primary-light)', textDecoration: 'underline' }}>lcr.annecy@gmail.com</a></li>
              </ul>

              <h3>2. Directeurs de la Publication</h3>
              <p>
                Le directeur de la publication du site internet est le représentant légal élu du Bureau de l'association Légumes & Cagettes Rebelles Annecy.
              </p>

              <h3>3. Hébergement du Site</h3>
              <p>
                Le site internet est hébergé par la société <strong>Vercel Inc.</strong> :
              </p>
              <ul>
                <li><strong>Adresse :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.</li>
                <li><strong>Site Internet :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-light)', textDecoration: 'underline' }}>https://vercel.com</a></li>
              </ul>

              <h3>4. Propriété Intellectuelle</h3>
              <p>
                Tous les textes, logos, designs et images créés par ou pour l'association présents sur ce site sont la propriété exclusive 
                de l'association Légumes & Cagettes Rebelles Annecy, à l'exclusion des marques ou logos partenaires (ex. HelloAsso, USMB, Polytech). 
                Toute reproduction ou représentation, intégrale ou partielle, du contenu de ce site sans accord écrit préalable de l'association est interdite.
              </p>
            </>
          )}

          {type === 'privacy' && (
            <>
              <h2>Politique de Confidentialité</h2>
              <p><em>Dernière mise à jour : Juin 2026</em></p>

              <h3>1. Collecte et Traitement des Données</h3>
              <p>
                L'association Légumes & Cagettes Rebelles Annecy accorde une grande importance au respect de votre vie privée et à la protection de vos données personnelles (conformité RGPD).
              </p>
              <p>
                Les seules données à caractère personnel collectées directement sur ce site sont celles saisies dans notre <strong>formulaire de contact</strong> (Nom, Email, Objet, Message). 
                Ces données sont transmises de manière sécurisée et ne sont utilisées que pour répondre à vos demandes d'informations ou de bénévolat. 
                Elles ne sont jamais transmises à des tiers, louées ou commercialisées. Elles sont conservées pour une durée maximale de 12 mois.
              </p>

              <h3>2. Commandes et Transactions Securisées</h3>
              <p>
                Pour la gestion de nos adhésions et de nos ventes hebdomadaires de cagettes, nous utilisons la plateforme sécurisée <strong>HelloAsso</strong>. 
                Toutes les informations bancaires et d'inscription sont saisies directement sur le site sécurisé (HTTPS) de HelloAsso. L'association n'a jamais accès à vos coordonnées bancaires. 
                Pour en savoir plus sur le traitement de vos données, veuillez consulter la politique de confidentialité de <a href="https://www.helloasso.com/confidentialite" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-light)', textDecoration: 'underline' }}>HelloAsso</a>.
              </p>

              <h3>3. Utilisation des Cookies</h3>
              <p>
                Ce site n'utilise aucun cookie de ciblage publicitaire ni aucun service tiers d'analyse comportementale intrusive (pas de Google AdSense ni de traceurs marketing). 
                Nous utilisons uniquement des cookies techniques indispensables au bon fonctionnement du site (tels que la mémorisation de vos préférences de consentement de cookies).
              </p>

              <h3>4. Droits des Utilisateurs</h3>
              <p>
                Conformément à la réglementation européenne (RGPD), vous disposez d'un droit d'accès, de rectification, de portabilité et d'effacement de vos données personnelles collectées via le formulaire. 
                Pour exercer ce droit, écrivez-nous simplement à l'adresse e-mail : <a href="mailto:lcr.annecy@gmail.com" style={{ color: 'var(--color-primary-light)', textDecoration: 'underline' }}>lcr.annecy@gmail.com</a>.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
