import { ArrowDown } from 'lucide-react';
import { useTypingAnimation } from '@/hooks/use-typing-animation';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const typedText = useTypingAnimation({
    words: ['Full-Stack Developer', 'AI Enthusiast', 'Mobile App Developer'],
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2000,
  });

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20">
      {/* Animated particles - fewer on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const isVisible = typeof window !== 'undefined' && (window.innerWidth > 768 || i < 8);
          if (!isVisible) return null;
          
          return (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-accent/30 rounded-full"
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
              }}
              animate={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}
      </div>

      {/* Decorative elements */}
      <motion.div 
        className="absolute top-1/4 right-4 lg:right-20 opacity-20 hidden sm:block"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.2, opacity: 0.4 }}
      >
        <svg className="w-20 h-20 lg:w-[120px] lg:h-[120px]" viewBox="0 0 120 120">
          <path
            d="M60 10 Q80 30 60 50 Q40 70 60 90 Q80 110 60 110"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M60 10 Q40 30 60 50 Q80 70 60 90 Q40 110 60 110"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </motion.div>
      
      <motion.div 
        className="absolute bottom-1/4 left-4 lg:left-20 opacity-10 hidden sm:block"
        animate={{ 
          x: [0, 15, 0],
          y: [0, -10, 0]
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg className="w-16 h-16 lg:w-20 lg:h-20" viewBox="0 0 80 80">
          <path d="M10 40 L30 20 L30 40 L10 40" fill="none" stroke="currentColor" strokeWidth="2"/>
          <path d="M10 50 L30 30 L30 50 L10 50" fill="none" stroke="currentColor" strokeWidth="2"/>
          <path d="M10 60 L30 40 L30 60 L10 60" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* Profile Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-accent/20 via-accent/30 to-accent/20 rounded-full blur-3xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-l from-accent/10 via-transparent to-accent/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1.1, 1, 1.1],
                  rotate: [360, 180, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
              <motion.img 
                src="/profile.jpg" 
                alt="Tharun M" 
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover object-center shadow-2xl border-4 border-accent/30"
                style={{ objectPosition: 'center 65%' }}
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{ 
                  scale: 1.08, 
                  rotate: [0, -3, 3, -3, 0],
                  y: -20,
                  boxShadow: "0 30px 60px -15px rgba(236, 179, 144, 0.6)"
                }}
                whileTap={{ scale: 0.98 }}
                onError={(e) => {
                  console.error('Image failed to load');
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-accent/50"
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="text-center lg:text-left flex-1">
            <motion.p 
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Welcome to my portfolio
            </motion.p>
            
            <motion.h1 
              className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Tharun M
              <br />
              <span className="text-accent min-h-[1.2em] inline-block whitespace-nowrap">
                {typedText}
                <span className="animate-blink">|</span>
              </span>
            </motion.h1>

            <motion.div 
              className="flex items-center justify-center lg:justify-start gap-4 mb-12"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div 
                className="coral-dot relative"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-accent"
                  animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0.4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.div>
              <span className="text-muted-foreground text-sm">Available for opportunities</span>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="group flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-full font-medium transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                View Projects
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-8 py-4 border border-border rounded-full font-medium transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="relative"
          >
            <ArrowDown className="w-4 h-4" />
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/20"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
