import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Code, Globe, Smartphone, Database, Wrench, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  // Programming
  { name: 'C', level: 85, category: 'Programming' },
  { name: 'C++', level: 80, category: 'Programming' },
  { name: 'Java', level: 75, category: 'Programming' },
  { name: 'Python', level: 80, category: 'Programming' },
  // Web
  { name: 'HTML', level: 95, category: 'Web' },
  { name: 'CSS', level: 90, category: 'Web' },
  { name: 'JavaScript', level: 85, category: 'Web' },
  { name: 'React', level: 80, category: 'Web' },
  // App
  { name: 'Flutter', level: 75, category: 'App' },
  // Database
  { name: 'MySQL', level: 80, category: 'Database' },
  { name: 'Firebase', level: 85, category: 'Database' },
  // Tools
  { name: 'Git', level: 85, category: 'Tools' },
  { name: 'VS Code', level: 90, category: 'Tools' },
];

const categories = ['Programming', 'Web', 'App', 'Database', 'Tools'];

const categoryIcons: Record<string, React.ReactNode> = {
  Programming: <Code className="w-5 h-5" />,
  Web: <Globe className="w-5 h-5" />,
  App: <Smartphone className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Tools: <Wrench className="w-5 h-5" />,
};

const categoryColors: Record<string, string> = {
  Programming: 'from-primary to-neon-cyan',
  Web: 'from-primary to-accent',
  App: 'from-neon-cyan to-neon-purple',
  Database: 'from-neon-purple to-neon-pink',
  Tools: 'from-accent to-primary',
};

const SkillCard = ({ skill, index }: { skill: Skill; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring', stiffness: 100 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div 
        className="glass-card p-4 hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden"
        whileHover={{ 
          y: -8,
          boxShadow: '0 20px 40px hsl(var(--primary) / 0.2)'
        }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Animated background glow */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r ${categoryColors[skill.category]} opacity-0`}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="flex justify-between items-center mb-3 relative z-10">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: isHovered ? 360 : 0 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="font-mono text-foreground font-medium">{skill.name}</span>
          </div>
          <motion.span 
            className="text-sm text-primary font-mono font-bold"
            animate={{ scale: isHovered ? 1.1 : 1 }}
          >
            {skill.level}%
          </motion.span>
        </div>
        
        {/* Enhanced Progress bar */}
        <div className="h-3 bg-secondary rounded-full overflow-hidden relative">
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${categoryColors[skill.category]} relative`}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Animated shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{
                x: isInView ? ['0%', '200%'] : '0%',
              }}
              transition={{
                duration: 1.5,
                delay: index * 0.1 + 1,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
          </motion.div>
          
          {/* Pulse dot at the end */}
          <motion.div
            className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-foreground`}
            initial={{ left: '0%', opacity: 0 }}
            animate={isInView ? { 
              left: `calc(${skill.level}% - 4px)`, 
              opacity: 1,
            } : { left: '0%', opacity: 0 }}
            transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const CategoryToggle = ({ 
  category, 
  isActive, 
  onClick 
}: { 
  category: string; 
  isActive: boolean; 
  onClick: () => void;
}) => {
  return (
    <motion.button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-sm transition-all duration-300 ${
        isActive 
          ? 'bg-primary text-primary-foreground shadow-lg' 
          : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        animate={{ rotate: isActive ? 360 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {categoryIcons[category]}
      </motion.span>
      {category}
    </motion.button>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategories, setActiveCategories] = useState<string[]>(categories);
  const [showAll, setShowAll] = useState(true);

  const toggleCategory = (category: string) => {
    if (showAll) {
      setShowAll(false);
      setActiveCategories([category]);
    } else if (activeCategories.includes(category)) {
      const newCategories = activeCategories.filter(c => c !== category);
      if (newCategories.length === 0) {
        setShowAll(true);
        setActiveCategories(categories);
      } else {
        setActiveCategories(newCategories);
      }
    } else {
      setActiveCategories([...activeCategories, category]);
    }
  };

  const toggleAll = () => {
    setShowAll(true);
    setActiveCategories(categories);
  };

  const filteredSkills = skills.filter(skill => activeCategories.includes(skill.category));

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-primary/5 blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${20 * i}%`,
              top: `${15 * i}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-mono mb-4"
            whileHover={{ scale: 1.05 }}
          >
            My Expertise
          </motion.span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I've probably broken these technologies 100 times before making them work. That's called experience, right?
          </p>
        </motion.div>

        {/* Category Filter Toggles */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.button
            onClick={toggleAll}
            className={`px-4 py-2 rounded-full font-mono text-sm transition-all duration-300 ${
              showAll 
                ? 'bg-primary text-primary-foreground shadow-lg' 
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All
          </motion.button>
          {categories.map((category) => (
            <CategoryToggle
              key={category}
              category={category}
              isActive={!showAll && activeCategories.includes(category)}
              onClick={() => toggleCategory(category)}
            />
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          layout
        >
          {filteredSkills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </motion.div>

        {/* Stats Counter */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { label: 'Technologies', value: skills.length },
            { label: 'Categories', value: categories.length },
            { label: 'Avg Proficiency', value: Math.round(skills.reduce((a, b) => a + b.level, 0) / skills.length) },
            { label: 'Cups of Coffee', value: '∞' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-card p-6 text-center"
              whileHover={{ y: -5, boxShadow: '0 10px 30px hsl(var(--primary) / 0.2)' }}
            >
              <motion.div
                className="text-3xl md:text-4xl font-bold text-gradient mb-2"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                {typeof stat.value === 'number' ? (
                  <CountUp end={stat.value} isInView={isInView} />
                ) : stat.value}
              </motion.div>
              <div className="text-sm text-muted-foreground font-mono">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Animated counter component
const CountUp = ({ end, isInView }: { end: number; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, isInView]);

  return <>{count}</>;
};

import React from 'react';

export default SkillsSection;
