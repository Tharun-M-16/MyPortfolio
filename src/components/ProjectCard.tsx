import { useState, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface ProjectCardProps {
  number: string;
  title: string;
  tech: string;
  description: string;
  index: number;
  githubUrl?: string;
  liveUrl?: string;
}

const ProjectCard = ({ number, title, tech, description, index, githubUrl, liveUrl }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Disable 3D effect on mobile/touch devices
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleLinkClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation(); // Prevent card click
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      ref={cardRef}
      className="project-card group relative"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      {/* Spotlight effect */}
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${x.get() * 100 + 50}% ${y.get() * 100 + 50}%, rgba(236, 179, 144, 0.15), transparent 40%)`,
        }}
      />
      <div className="flex items-start justify-between mb-6 relative" style={{ transform: "translateZ(50px)" }}>
        <motion.span 
          className="text-5xl font-display font-bold text-muted-foreground/30 group-hover:text-accent transition-colors duration-300 relative"
          animate={{ opacity: isHovered ? 1 : 0.3 }}
        >
          {number}
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: isHovered ? "200%" : "-100%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </motion.span>
        <motion.div 
          className={`w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center transition-all duration-300 relative ${isHovered ? 'bg-accent scale-110' : ''}`}
          whileHover={{ rotate: 45 }}
          transition={{ type: "spring", stiffness: 300 }}
          style={{ transform: "translateZ(75px)" }}
        >
          <ArrowUpRight className={`w-5 h-5 transition-all duration-300 ${isHovered ? 'text-accent-foreground translate-x-0.5 -translate-y-0.5' : 'text-accent'}`} />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-accent"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 0] }}
            transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
          />
        </motion.div>
      </div>

      <motion.h3 
        className="font-display text-2xl font-semibold mb-3 group-hover:text-accent transition-colors duration-300"
        animate={{ x: isHovered ? 5 : 0 }}
        transition={{ type: "spring", stiffness: 300 }}
        style={{ transform: "translateZ(30px)" }}
      >
        {title}
      </motion.h3>

      <p className="text-sm text-muted-foreground mb-4 font-mono" style={{ transform: "translateZ(20px)" }}>
        {tech}
      </p>

      <p className="text-muted-foreground leading-relaxed mb-4" style={{ transform: "translateZ(20px)" }}>
        {description}
      </p>

      {/* Link badges */}
      <div className="flex gap-2 flex-wrap" style={{ transform: "translateZ(20px)" }}>
        {githubUrl && (
          <motion.span 
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-foreground/5 border border-border/50 group-hover:border-accent/50 transition-colors cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleLinkClick(e, githubUrl)}
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </motion.span>
        )}
        {liveUrl && (
          <motion.span 
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-accent/10 border border-accent/50 text-accent transition-colors cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleLinkClick(e, liveUrl)}
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </motion.span>
        )}
      </div>

      {/* Animated border on hover */}
      <motion.div 
        className="absolute inset-0 rounded-lg border-2 pointer-events-none" 
        initial={{ borderColor: 'rgba(236, 179, 144, 0)' }}
        animate={{ 
          borderColor: isHovered ? 'rgba(236, 179, 144, 0.5)' : 'rgba(236, 179, 144, 0)',
          boxShadow: isHovered ? '0 0 30px rgba(236, 179, 144, 0.3)' : '0 0 0 rgba(236, 179, 144, 0)'
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/5 to-transparent pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default ProjectCard;
