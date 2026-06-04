import React from 'react';
import { HeartHandshake, Gift, ArrowRight } from 'lucide-react';

export default function Support() {
  return (
    <section id="support" className="section section-bg-green">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle" style={{ color: 'var(--color-accent)' }}>Nous soutenir</span>
          <h2 className="section-title">Ensemble, cultivons la solidarité</h2>
          <p className="section-desc" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
            Il existe plusieurs façons de soutenir l'action de Légumes & Cagettes Rebelles à Annecy.
          </p>
        </div>

        <div className="features-grid">
          {/* Card 1: Volunteer */}
          <div className="glass-card-dark" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'between', height: '100%' }}>
            <div>
              <div className="feature-icon-box" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'var(--color-accent)' }}>
                <HeartHandshake size={28} />
              </div>
              <h3 style={{ color: 'var(--color-bg-white)', fontSize: '22px', marginBottom: '16px' }}>
                Devenir Bénévole
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', marginBottom: '24px', lineHeight: '1.6' }}>
                Vous avez 1h ou 2h de libre le mercredi ? Rejoignez l'équipe de bénévoles ! 
                Participez à la réception des légumes, à la mise en cagette et à la distribution 
                sur le campus. C'est l'occasion idéale de faire des rencontres chaleureuses et 
                d'agir concrètement. L'adhésion annuelle vous est offerte.
              </p>
            </div>
            <div style={{ marginTop: 'auto' }}>
              <a href="#contact" className="btn btn-outline-white" style={{ width: '100%' }}>
                Rejoindre l'équipe <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Card 2: Donation */}
          <div className="glass-card-dark" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'between', height: '100%' }}>
            <div>
              <div className="feature-icon-box" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'var(--color-accent)' }}>
                <Gift size={28} />
              </div>
              <h3 style={{ color: 'var(--color-bg-white)', fontSize: '22px', marginBottom: '16px' }}>
                Faire un Don
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', marginBottom: '24px', lineHeight: '1.6' }}>
                Votre soutien financier nous aide à pérenniser notre action. Les dons collectés 
                via HelloAsso servent exclusivement à financer le matériel logistique (balances, 
                tables, bâches de protection) et à offrir des cagettes de légumes gratuites d'urgence 
                aux étudiants signalés comme étant en grande difficulté par les services sociaux de l'USMB.
              </p>
            </div>
            <div style={{ marginTop: 'auto' }}>
              <a
                href="https://www.helloasso.com/associations/legumes-et-cagettes-rebelles-annecy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Faire un don sur HelloAsso <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
