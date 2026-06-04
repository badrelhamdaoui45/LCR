import React from 'react';
import { Calendar, MapPin, ShoppingBag, ArrowUpRight } from 'lucide-react';

export default function Distribution() {
  const steps = [
    {
      step: '1',
      title: 'Adhésion Annuelle (Facultative)',
      desc: 'Pour 5 € par an, devenez adhérent et soutenez l\'association. L\'adhésion vous donne accès au tarif réduit de 4 € par cagette au lieu de 6 €.',
    },
    {
      step: '2',
      title: 'Commande en Ligne',
      desc: 'Découvrez la composition de la cagette sur notre compte Instagram le week-end, puis passez commande en ligne avant le mardi soir.',
    },
    {
      step: '3',
      title: 'Retrait sur le Campus',
      desc: 'Récupérez vos légumes frais le mercredi entre 12h00 et 13h00, sur le stand situé entre Polytech Annecy-le-Vieux et le Restaurant Universitaire.',
    },
  ];

  return (
    <section id="distribution" className="section" style={{ backgroundColor: '#ebefe6' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Fonctionnement</span>
          <h2 className="section-title">Comment commander votre cagette ?</h2>
          <p className="section-desc">
            Un système simple, solidaire et sans intermédiaire pour des produits frais chaque semaine.
          </p>
        </div>

        <div className="distribution-grid">
          {/* Left Column: Timeline Steps */}
          <div className="timeline">
            {steps.map((step, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot">{step.step}</div>
                <div className="timeline-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Formulas & Contents */}
          <div className="glass-card" style={{ backgroundColor: 'var(--color-bg-white)' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingBag className="text-primary" /> Nos Formules
            </h3>
            
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Formule</th>
                  <th>Tarif</th>
                  <th>Détails</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Adhérent</strong> <span className="highlight-badge">Conseillé</span>
                  </td>
                  <td style={{ fontSize: '18px', fontWeight: '700', color: 'var(--color-primary)' }}>4,00 €</td>
                  <td style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                    Cagette hebdomadaire (limité à 1/semaine). Adhésion annuelle de 5 € requise.
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Non-Adhérent</strong>
                  </td>
                  <td style={{ fontSize: '18px', fontWeight: '700', color: 'var(--color-primary)' }}>6,00 €</td>
                  <td style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                    Achat ponctuel, sans engagement ni adhésion.
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Bénévole Actif</strong>
                  </td>
                  <td style={{ fontSize: '18px', fontWeight: '700', color: 'var(--color-primary)' }}>4,00 €</td>
                  <td style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                    Adhésion annuelle offerte pour les bénévoles.
                  </td>
                </tr>
              </tbody>
            </table>

            <div style={{ marginTop: '24px', padding: '20px', backgroundColor: 'var(--color-primary-extra-light)', borderRadius: 'var(--radius-sm)' }}>
              <h4 style={{ color: 'var(--color-primary-dark)', marginBottom: '8px', fontSize: '16px' }}>
                🥗 Que contient une cagette ?
              </h4>
              <p style={{ fontSize: '14px', color: 'var(--color-primary-dark)', lineHeight: '1.5' }}>
                Chaque cagette contient environ <strong>4 à 6 kg</strong> de fruits et légumes frais, locaux et de saison. 
                Exemple en automne/hiver : pommes de terre, poireaux, choux, carottes, oignons et pommes locales. 
                La composition change chaque semaine pour s'adapter aux récoltes de nos maraîchers partenaires !
              </p>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <a
                href="https://www.helloasso.com/associations/legumes-et-cagettes-rebelles-annecy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                Prendre mon adhésion (5€) <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
