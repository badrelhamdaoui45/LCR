import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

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

export default function InstagramFeed() {
  const posts = [
    {
      img: '/images/insta_1.png',
      caption: 'La cagette de la semaine ! 🥦🥕🍎',
      likes: '142',
      comments: '12',
    },
    {
      img: '/images/insta_2.png',
      caption: 'Merci à tous nos formidables bénévoles pour leur énergie ! 💚',
      likes: '198',
      comments: '15',
    },
    {
      img: '/images/insta_3.png',
      caption: 'Pommes et poires fraîches locales du verger d\'Annecy ! 🍏🍐',
      likes: '125',
      comments: '8',
    },
    {
      img: '/images/insta_4.png',
      caption: 'Installation du stand entre Polytech et le RU. On vous attend ! ☀️',
      likes: '210',
      comments: '24',
    },
  ];

  return (
    <section id="gallery" className="section section-bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Notre vie associative</span>
          <h2 className="section-title font-headings">Suivez-nous sur Instagram</h2>
          <p className="section-desc">
            Nous publions la composition de la cagette chaque week-end et partageons les coulisses 
            des distributions sur notre compte <a href="https://www.instagram.com/lcr.annecy/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-light)', fontWeight: '600', textDecoration: 'underline' }}>@lcr.annecy</a>.
          </p>
        </div>

        <div className="insta-grid">
          {posts.map((post, idx) => (
            <a
              key={idx}
              href="https://www.instagram.com/lcr.annecy/"
              target="_blank"
              rel="noopener noreferrer"
              className="insta-card"
            >
              <img src={post.img} alt={post.caption} className="insta-img" loading="lazy" />
              <div className="insta-overlay">
                <p style={{ padding: '0 20px', fontSize: '13px', textAlign: 'center', marginBottom: '8px', fontStyle: 'italic', fontWeight: '500' }}>
                  {post.caption}
                </p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <span>
                    <Heart size={18} fill="white" /> {post.likes}
                  </span>
                  <span>
                    <MessageCircle size={18} fill="white" /> {post.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a
            href="https://www.instagram.com/lcr.annecy/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <Instagram size={18} /> Rejoindre @lcr.annecy
          </a>
        </div>
      </div>
    </section>
  );
}
