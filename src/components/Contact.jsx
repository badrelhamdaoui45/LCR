import React, { useState } from 'react';
import { MapPin, Mail, Send, CheckCircle2 } from 'lucide-react';

const Instagram = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Question générale',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Simulate sending email
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Question générale',
        message: '',
      });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="section" style={{ backgroundColor: '#ebefe6' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Contact</span>
          <h2 className="section-title">Des questions ? Contactez-nous !</h2>
          <p className="section-desc">
            Que ce soit pour passer commande, devenir bénévole ou poser des questions sur nos maraîchers, 
            notre équipe étudiante est à votre écoute.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact details + Map Mock */}
          <div className="contact-info">
            <div className="contact-info-item">
              <div className="contact-info-icon-box">
                <MapPin size={24} />
              </div>
              <div className="contact-info-text">
                <h3>Lieux et Retraits</h3>
                <p>
                  <strong>Distribution :</strong> Mercredi (12h - 13h) entre Polytech et le RU.<br />
                  <strong>Siège social :</strong> IAE Annecy-le-Vieux, 4 chemin de Bellevue, 74000 Annecy.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon-box">
                <Mail size={24} />
              </div>
              <div className="contact-info-text">
                <h3>Courriel</h3>
                <p>
                  <a href="mailto:lcr.annecy@gmail.com">lcr.annecy@gmail.com</a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon-box">
                <Instagram size={24} />
              </div>
              <div className="contact-info-text">
                <h3>Réseaux Sociaux</h3>
                <p>
                  <a href="https://www.instagram.com/lcr.annecy/" target="_blank" rel="noopener noreferrer">
                    @lcr.annecy (Réponse rapide en DM)
                  </a>
                </p>
              </div>
            </div>

            {/* Campus map mock widget */}
            <div className="contact-map-mock">
              <div className="map-placeholder-bg"></div>
              <div className="map-placeholder-content">
                <MapPin size={32} className="text-primary" style={{ animation: 'bounce 2s infinite', marginBottom: '8px' }} />
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>Point de Distribution LCR</h4>
                <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', maxWidth: '220px', margin: '0 auto' }}>
                  Esplanade centrale, entre Polytech Annecy et le Restaurant Universitaire (RU).
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-card" style={{ backgroundColor: 'var(--color-bg-white)' }}>
            <h3 style={{ fontSize: '22px', marginBottom: '24px' }}>Envoyer un message</h3>
            
            {isSubmitted && (
              <div className="form-submit-success">
                <CheckCircle2 size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
                Merci ! Votre message a bien été envoyé. Notre équipe vous répondra très rapidement.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Adresse email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="nom@student.univ-smb.fr"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet</label>
                <select
                  id="subject"
                  name="subject"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="Question générale">Question générale</option>
                  <option value="Devenir bénévole">Devenir bénévole</option>
                  <option value="Partenariat maraîcher">Partenariat maraîcher</option>
                  <option value="Problème de commande">Problème de commande</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className="form-input"
                  placeholder="Votre message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{ resize: 'vertical' }}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                Envoyer le message <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
