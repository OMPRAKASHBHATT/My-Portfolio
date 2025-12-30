import { motion, useInView } from 'framer-motion';
import { ArrowDown, Download, Smartphone, Facebook, Instagram, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';
import { useRef } from 'react';
import Typewriter from './Typewriter';
import MagneticButton from './MagneticButton';

const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Om_Prakash_Bhatt_Resume.pdf';
    link.click();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
  };

  const roles = [
    'Web Developer',
    'App Developer', 
    'UI/UX Enthusiast',
    'Problem Solver',
    'Tech Explorer'
  ];

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background z-10"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, hsl(var(--accent) / 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, hsl(var(--primary) / 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.1) 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      
      {/* Grid pattern with animation */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2 }}
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--primary) / 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--primary) / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div 
          className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Text Content */}
          <motion.div className="flex-1 text-center lg:text-left" variants={itemVariants}>
            <motion.span 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-mono mb-4 sm:mb-6"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px hsl(var(--primary) / 0.4)' }}
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Powered by caffeine & curiosity
            </motion.span>

            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4"
              variants={itemVariants}
            >
              Hi, I'm{' '}
              <span className="text-gradient neon-text relative">
                Om Prakash Bhatt
                <motion.span
                  className="absolute -inset-2 bg-primary/20 blur-xl rounded-lg -z-10"
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
            </motion.h1>

            <motion.h2 
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-4 sm:mb-6 font-mono h-8"
              variants={itemVariants}
            >
              BTech CSE Student | <span className="text-primary">
                <Typewriter texts={roles} speed={80} deleteSpeed={40} />
              </span>
            </motion.h2>

            <motion.p 
              className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8"
              variants={itemVariants}
            >
              Coding by day, debugging by night — still figuring out which one pays more! 
              I build apps that make users say "Wow, I actually needed this!" 🚀
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              <MagneticButton strength={0.2}>
                <Button 
                  size="lg" 
                  className="group relative overflow-hidden w-full sm:w-auto"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <motion.span 
                    className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    style={{ opacity: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    View Projects
                    <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                  </span>
                </Button>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="group border-primary/50 hover:border-primary hover:bg-primary/10 w-full sm:w-auto relative overflow-hidden"
                  onClick={handleDownloadResume}
                >
                  <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                  Download Resume
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Social Links with enhanced animations */}
            <motion.div 
              className="flex gap-4 mt-6 sm:mt-8 justify-center lg:justify-start"
              variants={itemVariants}
            >
              {[
                { icon: Smartphone, href: '#projects', label: 'My Apps' },
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 5,
                    boxShadow: '0 0 30px hsl(var(--primary) / 0.5)' 
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image with enhanced effects */}
          <motion.div 
            className="flex-1 flex justify-center lg:justify-end order-first lg:order-last"
            variants={itemVariants}
          >
            <div className="relative">
              {/* Multiple glow layers */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-3xl opacity-30"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              {/* Rotating rings */}
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
                <motion.div 
                  className="absolute inset-0 rounded-full border-2 border-primary/30 border-dashed"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div 
                  className="absolute inset-4 rounded-full border-2 border-accent/20 border-dotted"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div 
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-primary p-1"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-full h-full rounded-full bg-background" />
                </motion.div>
                
                {/* Profile Image Container */}
                <motion.div 
                  className="absolute inset-2 rounded-full overflow-hidden border-2 border-primary/30"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={profilePhoto} 
                    alt="Om Prakash Bhatt - Web & App Developer"
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0"
                    whileHover={{ opacity: 1 }}
                  />
                </motion.div>

                {/* Floating elements with enhanced animations */}
                <motion.div 
                  className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center backdrop-blur-sm"
                  animate={{ 
                    y: [-10, 10, -10],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-base sm:text-lg">💻</span>
                </motion.div>

                <motion.div 
                  className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-accent/20 border border-accent/50 flex items-center justify-center backdrop-blur-sm"
                  animate={{ 
                    y: [10, -10, 10],
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-base sm:text-lg">🚀</span>
                </motion.div>

                <motion.div 
                  className="absolute top-1/2 -right-4 sm:-right-8 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neon-cyan/20 border border-neon-cyan/50 flex items-center justify-center backdrop-blur-sm"
                  animate={{ 
                    x: [-5, 5, -5],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-xs sm:text-sm">⚡</span>
                </motion.div>

                <motion.div 
                  className="absolute bottom-1/4 -left-4 sm:-left-8 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neon-pink/20 border border-neon-pink/50 flex items-center justify-center backdrop-blur-sm"
                  animate={{ 
                    x: [5, -5, 5],
                    y: [0, -10, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-xs sm:text-sm">🎨</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced scroll indicator */}
      <motion.div 
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#skills" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors group">
          <motion.span 
            className="text-xs sm:text-sm mb-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Scroll Down
          </motion.span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-current flex items-start justify-center p-2"
            whileHover={{ borderColor: 'hsl(var(--primary))' }}
          >
            <motion.div
              className="w-1.5 h-1.5 bg-current rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
