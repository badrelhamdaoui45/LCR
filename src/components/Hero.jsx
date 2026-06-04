import React from 'react';
import { ArrowRight, Leaf, ShieldAlert } from 'lucide-react';

export default function Hero() {
  return (
    <header id="hero" className="hero-wrapper">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Content */}
          <div className="hero-content animate-slide-up">
            <div className="hero-badge">
              <Leaf size={16} />
              <span>Association Étudiante • USMB Annecy</span>
            </div>
            
            <h1 className="hero-title">
              Des légumes bio et locaux <span>à prix rebelles</span> pour les étudiants.
            </h1>
            
            <p className="hero-desc">
              Légumes & Cagettes Rebelles lutte contre la précarité étudiante et l'inflation. 
              Chaque semaine, nous distribuons des paniers de saison, locaux et écoresponsables 
              directement sur le campus d'Annecy-le-Vieux.
            </p>
            
            <div className="hero-ctas">
              <a
                href="https://www.helloasso.com/associations/legumes-et-cagettes-rebelles-annecy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Commander ma cagette <ArrowRight size={18} />
              </a>
              <a href="#about" className="btn btn-outline">
                Découvrir le projet
              </a>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="hero-image-container animate-fade-in">
            <img
              src="/images/hero_vegetables.png"
              alt="Cagette de légumes locaux frais devant les Alpes à Annecy"
              className="hero-image"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
