import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

export default function CookieBanner({ onOpenPrivacy }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user already made a choice
    const consent = localStorage.getItem('lcr-cookie-consent');
    if (!consent) {
      // Small delay for smooth entry
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lcr-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleRefuse = () => {
    localStorage.setItem('lcr-cookie-consent', 'refused');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner" role="status" aria-live="polite">
      <div className="cookie-title">
        <Cookie size={20} className="text-primary" />
        <span>Respect de la vie privée</span>
      </div>
      <p className="cookie-desc">
        Nous utilisons uniquement des cookies techniques indispensables au bon fonctionnement du site. 
        Aucun traceur publicitaire ou statistique n'est déposé.{' '}
        <button
          onClick={onOpenPrivacy}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-primary-light)',
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: 0,
            font: 'inherit',
          }}
        >
          En savoir plus
        </button>
      </p>
      <div className="cookie-actions">
        <button className="cookie-btn-refuse" onClick={handleRefuse}>
          Refuser
        </button>
        <button className="cookie-btn-accept" onClick={handleAccept}>
          Accepter
        </button>
      </div>
    </div>
  );
}
