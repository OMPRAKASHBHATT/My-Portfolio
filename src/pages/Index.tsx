import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import GlowingCursor from '@/components/GlowingCursor';
import FloatingElements from '@/components/FloatingElements';
import ScrollProgress from '@/components/ScrollProgress';
import GudiyaBot from '@/components/GudiyaBot/GudiyaBot';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleOpenChat = useCallback(() => {
    setIsChatOpen(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <GlowingCursor />
      <ScrollProgress />

      <motion.div 
        className={`min-h-screen bg-background text-foreground overflow-x-hidden ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <ParticleBackground />
        <FloatingElements />
        <Navbar onOpenChat={handleOpenChat} />
        
        <main>
          <HeroSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection onOpenChat={handleOpenChat} />
        </main>
        
        <Footer />
      </motion.div>

      <GudiyaBot 
        externalOpen={isChatOpen} 
        onExternalOpenChange={setIsChatOpen} 
      />
    </>
  );
};

export default Index;
