import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Distribution from './components/Distribution';
import Support from './components/Support';
import InstagramFeed from './components/InstagramFeed';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import LegalNotice from './components/LegalNotice';

export default function App() {
  const [modalType, setModalType] = useState(null); // 'legal', 'privacy', or null
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (type) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Delay clearing type to allow closing animation to complete
    setTimeout(() => {
      setModalType(null);
    }, 300);
  };

  return (
    <>
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Page Layout Sections */}
      <main>
        <Hero />
        <About />
        <Distribution />
        <Support />
        <InstagramFeed />
        <Contact />
      </main>

      {/* Footer containing statutory declarations */}
      <Footer 
        onOpenLegal={() => openModal('legal')} 
        onOpenPrivacy={() => openModal('privacy')} 
      />

      {/* Cookie Consent Banner */}
      <CookieBanner onOpenPrivacy={() => openModal('privacy')} />

      {/* Full screen modal overlays for Legal Notices / GDPR */}
      <LegalNotice 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        type={modalType} 
      />
    </>
  );
}
