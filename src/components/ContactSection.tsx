import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Smartphone, Facebook, Instagram, Download, Sparkles, MessageCircle, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import ScrollReveal from './ScrollReveal';
import MagneticButton from './MagneticButton';

interface ContactSectionProps {
  onOpenChat?: () => void;
}

const ContactSection = ({ onOpenChat }: ContactSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Message Sent! 🎉',
      description: "Thanks for reaching out! I'll respond faster than my code compiles.",
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'omprakashbhatt194@gmail.com', href: 'mailto:omprakashbhatt194@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+979807654321', href: 'tel:+979807654321' },
    { icon: MapPin, label: 'Location', value: 'India', href: '#' },
  ];

  const socialLinks = [
    { icon: Smartphone, label: 'My Apps', href: '#projects' },
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        />
        <motion.div
          className="absolute top-1/3 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
          animate={{ scale: [1.3, 1, 1.3], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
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
              <MessageCircle className="w-4 h-4 animate-bounce" />
              Let's Chat!
            </motion.span>
            <h2 className="section-title text-2xl sm:text-3xl lg:text-4xl">Contact Me</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-4">
              Got a project idea? Want to collaborate? Or just want to say hi? My inbox is always open! ✨
            </p>
          </motion.div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <ScrollReveal direction="left" delay={0.2}>
            <motion.div 
              className="glass-card p-6 sm:p-8 relative overflow-hidden"
              whileHover={{ boxShadow: '0 20px 40px hsl(var(--primary) / 0.1)' }}
            >
              {/* Form glow effect */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-xl blur-xl opacity-0"
                animate={{ opacity: focusedField ? 0.5 : 0 }}
                transition={{ duration: 0.3 }}
              />

              <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 sm:mb-6 flex items-center gap-2 relative z-10">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 relative z-10">
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.div 
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label htmlFor="name" className="text-xs sm:text-sm text-muted-foreground">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="John Doe"
                      required
                      className="bg-secondary/50 border-border focus:border-primary transition-all text-sm sm:text-base focus:ring-2 focus:ring-primary/20"
                    />
                  </motion.div>
                  <motion.div 
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label htmlFor="email" className="text-xs sm:text-sm text-muted-foreground">
                      Your Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="john@example.com"
                      required
                      className="bg-secondary/50 border-border focus:border-primary transition-all text-sm sm:text-base focus:ring-2 focus:ring-primary/20"
                    />
                  </motion.div>
                </div>

                <motion.div 
                  className="space-y-2"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <label htmlFor="subject" className="text-xs sm:text-sm text-muted-foreground">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Project Inquiry"
                    required
                    className="bg-secondary/50 border-border focus:border-primary transition-all text-sm sm:text-base focus:ring-2 focus:ring-primary/20"
                  />
                </motion.div>

                <motion.div 
                  className="space-y-2"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <label htmlFor="message" className="text-xs sm:text-sm text-muted-foreground">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Tell me about your project..."
                    required
                    rows={5}
                    className="bg-secondary/50 border-border focus:border-primary transition-all resize-none text-sm sm:text-base focus:ring-2 focus:ring-primary/20"
                  />
                </motion.div>

                <MagneticButton strength={0.15} className="w-full">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full group relative overflow-hidden"
                    disabled={isSubmitting}
                  >
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      style={{ opacity: 0.3 }}
                    />
                    {isSubmitting ? (
                      <span className="flex items-center gap-2 relative z-10">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                        />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 relative z-10">
                        Send Message
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </span>
                    )}
                  </Button>
                </MagneticButton>
              </form>
            </motion.div>
          </ScrollReveal>

          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Contact Details */}
            <ScrollReveal direction="right" delay={0.3}>
              <motion.div 
                className="glass-card p-6 sm:p-8"
                whileHover={{ boxShadow: '0 20px 40px hsl(var(--primary) / 0.1)' }}
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 sm:mb-6 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Contact Info
                </h3>
                
                <div className="space-y-4 sm:space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={info.label}
                      href={info.href}
                      className="flex items-center gap-3 sm:gap-4 group"
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="p-2 sm:p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        <info.icon size={20} className="sm:w-6 sm:h-6" />
                      </motion.div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm text-muted-foreground">{info.label}</p>
                        <p className="text-foreground font-medium group-hover:text-primary transition-colors text-sm sm:text-base truncate">
                          {info.value}
                        </p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Social Links */}
            <ScrollReveal direction="right" delay={0.4}>
              <motion.div 
                className="glass-card p-6 sm:p-8"
                whileHover={{ boxShadow: '0 20px 40px hsl(var(--primary) / 0.1)' }}
              >
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">Connect With Me</h3>
                
                <div className="flex gap-3 sm:gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="p-3 sm:p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300"
                      aria-label={social.label}
                      whileHover={{ 
                        scale: 1.15, 
                        rotate: [0, -10, 10, 0],
                        boxShadow: '0 0 30px hsl(var(--primary) / 0.4)' 
                      }}
                      whileTap={{ scale: 0.9 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    >
                      <social.icon size={20} className="sm:w-6 sm:h-6" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Gudiya Bot Chat Button */}
            <ScrollReveal direction="right" delay={0.5}>
              <motion.div 
                className="glass-card p-6 sm:p-8 relative overflow-hidden group cursor-pointer"
                whileHover={{ boxShadow: '0 20px 40px hsl(var(--primary) / 0.2)' }}
                onClick={onOpenChat}
              >
                {/* Animated hearts background */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-primary/20"
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ 
                        y: [100, -20], 
                        opacity: [0, 0.6, 0],
                        x: [0, (i % 2 === 0 ? 15 : -15)]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        delay: i * 0.4,
                        ease: 'easeOut'
                      }}
                      style={{ left: `${15 + i * 15}%` }}
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </motion.div>
                  ))}
                </div>

                {/* Glowing border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ 
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--accent) / 0.2))',
                    filter: 'blur(1px)'
                  }}
                />

                <div className="relative z-10">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      💕
                    </motion.div>
                    Talk with Om's Love
                  </h3>
                  <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
                    Chat with Gudiya Bot — your romantic, funny, intelligent AI companion! 🤖❤️
                  </p>
                  <MagneticButton strength={0.15} className="w-full">
                    <Button
                      size="lg"
                      className="w-full group relative overflow-hidden"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenChat?.();
                      }}
                    >
                      <motion.span 
                        className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        style={{ opacity: 0.3 }}
                      />
                      <Heart className="w-5 h-5 mr-2 group-hover:animate-pulse relative z-10 fill-current" />
                      <span className="relative z-10">Start Chatting</span>
                    </Button>
                  </MagneticButton>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Resume Download */}
            <ScrollReveal direction="right" delay={0.6}>
              <motion.div 
                className="glass-card p-6 sm:p-8 relative overflow-hidden"
                whileHover={{ boxShadow: '0 20px 40px hsl(var(--primary) / 0.1)' }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4 relative z-10 flex items-center gap-2">
                  <Download className="w-5 h-5 text-primary animate-bounce" />
                  Download Resume
                </h3>
                <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base relative z-10">
                  Want the TL;DR of my skills? Grab my resume!
                </p>
                <MagneticButton strength={0.15} className="w-full">
                  <Button
                    size="lg"
                    className="w-full group relative overflow-hidden"
                    onClick={() => {
                      toast({
                        title: 'Resume Download 📄',
                        description: 'Your download will start shortly!',
                      });
                    }}
                  >
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      style={{ opacity: 0.3 }}
                    />
                    <Download className="w-5 h-5 mr-2 group-hover:animate-bounce relative z-10" />
                    <span className="relative z-10">Download Resume</span>
                  </Button>
                </MagneticButton>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
