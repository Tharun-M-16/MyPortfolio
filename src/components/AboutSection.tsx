import { motion } from 'framer-motion';

const AboutSection = () => {
  const skills = {
    Frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
    Backend: ['Node.js', 'Python', 'Flask'],
    Database: ['MySQL', 'MongoDB'],
    Tools: ['Git', 'VS Code', 'Firebase'],
  };

  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p 
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Biography
            </motion.p>
            <motion.p 
              className="text-lg lg:text-xl leading-relaxed text-muted-foreground mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              I'm Tharun M, a developer who enjoys learning by building. I work across web, Android, and AI-based applications, creating projects like weather systems, mobile tracking tools, and management platforms.
            </motion.p>
            <motion.p 
              className="text-lg lg:text-xl leading-relaxed text-muted-foreground mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              I'm always exploring new tech, improving my skills, and turning ideas into useful products.
            </motion.p>
            
            <motion.div 
              className="flex items-center gap-4 mb-12"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ x: 10 }}
            >
              <div className="coral-dot" />
              <div>
                <p className="text-sm text-muted-foreground">Education</p>
                <p className="font-medium">B.Tech – Information Technology</p>
                <p className="text-sm text-muted-foreground">Kongu Engineering College (2023–2027)</p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              whileHover={{ x: 10 }}
            >
              <div className="coral-dot" />
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-medium">Student Developer</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p 
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Skills & Technologies
            </motion.p>
            <div className="space-y-8">
              {Object.entries(skills).map(([category, items], categoryIndex) => (
                <motion.div 
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + categoryIndex * 0.1 }}
                >
                  <h3 className="font-display text-lg font-medium mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {items.map((skill, skillIndex) => (
                      <motion.span 
                        key={skill} 
                        className="skill-tag relative overflow-hidden"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                          delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.05,
                          type: "spring",
                          stiffness: 200
                        }}
                        whileHover={{ 
                          scale: 1.15, 
                          rotate: [0, -3, 3, 0],
                          y: -5,
                          boxShadow: "0 10px 25px -5px rgba(236, 179, 144, 0.4)",
                          transition: { duration: 0.3 }
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/20 to-accent/0"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.6 }}
                        />
                        <span className="relative z-10">{skill}</span>
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
