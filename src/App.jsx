import { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CompCard from "./components/CompCard";
import Gallery from "./components/Gallery";
import VideoShowcase from "./components/VideoShowcase";
import Lightbox from "./components/Lightbox";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollEnhancements from "./components/ScrollEnhancements";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import MobileBottomNav from "./components/MobileBottomNav";

export default function App() {
  const [lightboxState, setLightboxState] = useState({
    items: [],
    currentIndex: null,
  });

  const handleSelectImage = useCallback((selectedItem, filteredList) => {
    const index = filteredList.findIndex((item) => item.id === selectedItem.id);
    setLightboxState({
      items: filteredList,
      currentIndex: index >= 0 ? index : 0,
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState({ items: [], currentIndex: null });
  }, []);

  const handleNavigateLightbox = useCallback((nextIndex) => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: nextIndex,
    }));
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <ScrollEnhancements />
      <Navbar />
      <main>
        <Hero />
        <CompCard />
        <Gallery onSelectImage={handleSelectImage} />
        <VideoShowcase />
        <Contact />
      </main>
      <Footer />

      <Lightbox
        items={lightboxState.items}
        currentIndex={lightboxState.currentIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />

      <FloatingWhatsApp />
      <MobileBottomNav />
    </div>
  );
}
