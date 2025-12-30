import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Smartphone, Folder, Rocket, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from './ScrollReveal';

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  appLink?: string;
  live?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'My digital home where pixels meet personality. Built with love, coffee, and a sprinkle of existential crisis.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
    appLink: '#',
    live: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Manager App',
    description: 'Because sticky notes were getting out of hand. Now you can procrastinate digitally!',
    techStack: ['Flutter', 'Firebase'],
    appLink: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'E-commerce Website',
    description: 'Shop till you drop, but online so your legs dont hurt. Cart abandonment included for free!',
    techStack: ['React', 'Node.js', 'MongoDB'],
    appLink: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Chat Application',
    description: 'Send messages faster than your WiFi can handle. Emoji support because words are overrated.',
    techStack: ['Flutter', 'Firebase', 'Node.js'],
    appLink: '#',
  },
  {
    id: 5,
    title: 'Weather App',
    description: 'Finally, an app that tells you its raining while youre already soaking wet. Revolutionary!',
    techStack: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API'],
    appLink: '#',
    live: '#',
  },
  {
    id: 6,
    title: 'Blogging Platform',
    description: 'A place where thoughts go to live forever. Warning: May cause sudden urge to share opinions.',
    techStack: ['React', 'Node.js', 'MongoDB'],
    appLink: '#',
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -10 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div 
        className="glass-card h-full p-4 sm:p-6 transition-all duration-500 relative overflow-hidden"
        whileHover={{ 
          y: -10,
          rotateY: 2,
          boxShadow: '0 25px 50px hsl(var(--primary) / 0.25)'
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Animated border glow */}
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-primary/0"
          animate={{
            borderColor: isHovered ? 'hsl(var(--primary) / 0.5)' : 'hsl(var(--primary) / 0)',
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <motion.div 
            className="p-2 sm:p-3 rounded-lg bg-primary/10 text-primary"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <Folder size={20} className="sm:w-6 sm:h-6" />
          </motion.div>
          <div className="flex gap-2 sm:gap-3">
            {project.appLink && (
              <motion.a
                href={project.appLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-full hover:bg-primary/10"
                aria-label="Open App"
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Smartphone size={18} className="sm:w-5 sm:h-5" />
              </motion.a>
            )}
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-full hover:bg-primary/10"
                aria-label="View Live"
                whileHover={{ scale: 1.2, rotate: -15 }}
                whileTap={{ scale: 0.9 }}
              >
                <ExternalLink size={18} className="sm:w-5 sm:h-5" />
              </motion.a>
            )}
          </div>
        </div>

        {/* Content */}
        <motion.h3 
          className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors relative z-10"
          animate={{ x: isHovered ? 5 : 0 }}
        >
          {project.title}
        </motion.h3>
        <p className="text-muted-foreground text-xs sm:text-sm mb-4 line-clamp-3 relative z-10">
          {project.description}
        </p>

        {/* Tech Stack with stagger animation */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto relative z-10">
          {project.techStack.map((tech, techIndex) => (
            <motion.span
              key={tech}
              className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-mono rounded-full bg-secondary text-primary border border-primary/20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: index * 0.1 + techIndex * 0.05 + 0.3 }}
              whileHover={{ scale: 1.1, backgroundColor: 'hsl(var(--primary) / 0.2)' }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <motion.div 
            className="absolute top-3 right-3 sm:top-4 sm:right-4"
            animate={{ rotate: isHovered ? [0, -10, 10, 0] : 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-mono rounded bg-primary/20 text-primary border border-primary/30">
              <Star size={10} className="fill-current" />
              Featured
            </span>
          </motion.div>
        )}

        {/* View Project overlay */}
        <motion.div
          className="absolute inset-0 bg-primary/90 flex items-center justify-center opacity-0 rounded-xl"
          animate={{ opacity: isHovered ? 0.95 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: isHovered ? 1 : 0.8, opacity: isHovered ? 1 : 0 }}
            className="flex items-center gap-2 text-primary-foreground font-semibold"
          >
            <Eye size={20} />
            View Project
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <motion.div
            ref={ref}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-mono mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Rocket className="w-4 h-4 animate-bounce" />
              My Digital Babies
            </motion.span>
            <h2 className="section-title text-2xl sm:text-3xl lg:text-4xl">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-4">
              Warning: These projects were built during late-night coding sessions. May contain traces of genius and caffeine.
            </p>
          </motion.div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <ScrollReveal delay={0.5}>
          <motion.div
            className="text-center mt-8 sm:mt-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 hover:border-primary hover:bg-primary/10 w-full sm:w-auto group"
                onClick={() => window.open('#', '_blank')}
              >
                <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                Explore All Apps
              </Button>
            </motion.div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
