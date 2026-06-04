import React from 'react';
import { Heart, MapPin, Recycle, Users } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Heart size={28} />,
      title: 'Solidarité Étudiante',
      desc: 'Nous combattons la précarité alimentaire étudiante en vendant nos cagettes à prix coûtant grâce au travail bénévole et au soutien de nos partenaires.',
    },
    {
      icon: <MapPin size={28} />,
      title: 'Local & De Saison',
      desc: 'Nous collaborons avec des maraîchers locaux de la région d\'Annecy pour proposer des fruits et légumes frais, réduisant l\'empreinte carbone.',
    },
    {
      icon: <Recycle size={28} />,
      title: 'Zéro Gaspillage',
      desc: 'Nous revalorisons les surplus agricoles et les légumes déclassés, délicieux mais boudés par la grande distribution, pour limiter le gaspillage alimentaire.',
    },
  ];

  return (
    <section id="about" className="section section-bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Qui sommes-nous ?</span>
          <h2 className="section-title">L'alimentation saine et locale à portée d'étudiant</h2>
          <p className="section-desc">
            Légumes & Cagettes Rebelles est une association loi 1901 gérée par des étudiants, 
            pour les étudiants de l'Université Savoie Mont Blanc (campus d'Annecy-le-Vieux).
          </p>
        </div>

        <div className="features-grid">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="glass-card">
              <div className="feature-icon-box">{pillar.icon}</div>
              <h3 style={{ fontSize: '22px', marginBottom: '12px' }}>{pillar.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass-card-dark" style={{ marginTop: '60px', padding: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '24px', alignItems: 'center' }}>
            <div className="feature-icon-box" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'var(--color-accent)', marginBottom: 0 }}>
              <Users size={32} />
            </div>
            <div>
              <h3 style={{ color: 'var(--color-bg-white)', fontSize: '24px', marginBottom: '8px' }}>
                Une initiative étudiante et participative
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '16px', lineHeight: '1.7' }}>
                Chez Légumes & Cagettes Rebelles, ce sont les étudiants qui s'organisent ! 
                Du transport des cagettes à la pesée, en passant par la gestion du site et de la distribution, 
                tout est réalisé par nos formidables bénévoles. Ce fonctionnement collaboratif nous permet 
                d'exclure tout intermédiaire et de maintenir des tarifs exceptionnels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
