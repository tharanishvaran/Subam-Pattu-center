import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShowroomProvider, useShowroom } from './context/ShowroomContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TryTheLookSection } from './components/TryTheLookSection';
import { PickASelectionSection } from './components/PickASelectionSection';
import { OurStorySection } from './components/OurStorySection';
import { BridalSection } from './components/BridalSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { MediaStudioModal } from './components/MediaStudioModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { MobileActionBar } from './components/MobileActionBar';

gsap.registerPlugin(ScrollTrigger);

const ShowroomLayout: React.FC = () => {
  const { products, selectedCollectionCategory } = useShowroom();

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [products.length, selectedCollectionCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A080B]">
      <Navbar />
      <main className="flex-1 bg-white">
        <HeroSection />
        <TryTheLookSection />
        <PickASelectionSection />
        <BridalSection />
        <GallerySection />
        <OurStorySection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <Footer />
      <ProductDetailModal />
      <MediaStudioModal />
      <WhatsAppWidget />
      <MobileActionBar />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ShowroomProvider>
      <ShowroomLayout />
    </ShowroomProvider>
  );
};

export default App;
