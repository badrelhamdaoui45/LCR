import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenLegal, onOpenPrivacy }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: About & Identification */}
          <div className="footer-col-about">
            <h3 style={{ color: 'var(--color-bg-white)', fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span>🥗</span> LCR Annecy
            </h3>
            <p className="footer-meta-info" style={{ marginBottom: '16px' }}>
              Légumes & Cagettes Rebelles Annecy est une association étudiante engagée dans la solidarité alimentaire, l'anti-gaspillage et les circuits courts sur le campus de l'USMB.
            </p>
            <div className="footer-meta-info" style={{ fontSize: '13px' }}>
              Association Loi 1901 déclarée en Préfecture<br />
              <strong>SIREN :</strong> 921 512 687<br />
              <strong>RNA :</strong> W741009139
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li>
                <a href="#about" className="footer-meta-info footer-link">Qui sommes-nous</a>
              </li>
              <li>
                <a href="#distribution" className="footer-meta-info footer-link">Nos Cagettes</a>
              </li>
              <li>
                <a href="#support" className="footer-meta-info footer-link">Nous soutenir</a>
              </li>
              <li>
                <a href="#gallery" className="footer-meta-info footer-link">Galerie Instagram</a>
              </li>
              <li>
                <a href="#contact" className="footer-meta-info footer-link">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="footer-title">Contact & Distribution</h4>
            <ul className="footer-links">
              <li className="footer-meta-info">
                <strong>Retrait :</strong> Mercredi (12h - 13h) sur le campus d'Annecy-le-Vieux, entre Polytech et le RU.
              </li>
              <li className="footer-meta-info">
                <strong>Siège :</strong> IAE Annecy-le-Vieux, 4 chemin de Bellevue, 74000 Annecy.
              </li>
              <li className="footer-meta-info">
                <strong>E-mail :</strong> <a href="mailto:lcr.annecy@gmail.com" style={{ textDecoration: 'underline' }}>lcr.annecy@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Links */}
          <div>
            <h4 className="footer-title">Réseaux & Commande</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://www.helloasso.com/associations/legumes-et-cagettes-rebelles-annecy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-meta-info footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  Boutique HelloAsso <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/lcr.annecy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-meta-info footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  Instagram @lcr.annecy <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.univ-smb.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-meta-info footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  Université Savoie Mont Blanc <ArrowUpRight size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            © {currentYear} Légumes & Cagettes Rebelles Annecy. Tous droits réservés. Hébergé sur Vercel.
          </div>
          <div className="footer-legal-links">
            <button className="footer-legal-btn" onClick={onOpenLegal}>
              Mentions Légales
            </button>
            <button className="footer-legal-btn" onClick={onOpenPrivacy}>
              Politique de Confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
