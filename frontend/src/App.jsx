import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FlashNews from './components/FlashNews';
import HeroSection from './components/HeroSection';
import WhyOscar from './components/WhyOscar';
import VisionMission from './components/VisionMission';
import PlacementStats from './components/PlacementStats';
import AcademicsSection from './components/AcademicsSection';
import KeyFigures from './components/KeyFigures';
import CampusLife from './components/CampusLife';
import IndustriesSection from './components/IndustriesSection';
import NewsEvents from './components/NewsEvents';
import RecruitersMarquee from './components/RecruitersMarquee';
import Footer from './components/Footer';
import InfoModal from './components/InfoModal';
import ScrollToTop from './components/ScrollToTop';
import './components/HomePage.css';

export default function App() {
  const [modalState, setModalState] = useState(null);

  const handleOpenModal = (type, data = null) => {
    if (type === 'placements') {
      const el = document.getElementById('placements');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setModalState({ type, data });
  };

  return (
    <div className="app-shell">
      <Navbar onOpenModal={handleOpenModal} />
      <main>
        <FlashNews onOpenModal={handleOpenModal} />
        <HeroSection onOpenModal={handleOpenModal} />
        <WhyOscar onOpenModal={handleOpenModal} />
        <VisionMission />
        <PlacementStats />
        <AcademicsSection onOpenModal={handleOpenModal} />
        <KeyFigures />
        <CampusLife />
        <IndustriesSection />
        <NewsEvents onOpenModal={handleOpenModal} />
        <RecruitersMarquee />
      </main>
      <Footer onOpenModal={handleOpenModal} />
      <ScrollToTop />
      <InfoModal modalState={modalState} onClose={() => setModalState(null)} />
    </div>
  );
}
