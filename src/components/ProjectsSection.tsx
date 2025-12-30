import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';

const ProjectsSection = () => {
  const projects = [
    {
      number: '01',
      title: 'Mobiscan – Lost Mobile Tracker',
      tech: 'Android (Kotlin/Java), Firebase, Google Location Services',
      description: 'Mobiscan helps users track lost phones in real time. It sends SIM-change alerts, captures intruder selfies, and includes a web dashboard for remote monitoring.',
      githubUrl: 'https://github.com/Tharun-M-16/Mobiscan-Intelligent-Mobile-Location-Recovery-System',
    },
    {
      number: '02',
      title: 'Cloudburst Prediction System',
      tech: 'Python, ML, Pandas, Matplotlib, Sklearn',
      description: 'ML model to predict cloudburst probability using climate parameters with visualization and alert logic.',
      githubUrl: 'https://github.com/Tharun-M-16/CLOUDBURST-PREDICTION-SYSTEM',
    },
    {
      number: '03',
      title: 'SpamShield – Spam Detection System',
      tech: 'Python, Streamlit, NLP, Scikit-Learn',
      description: 'Web app that detects spam text with instant ML-based predictions, includes light/dark theme UI.',
      githubUrl: 'https://github.com/Tharun-M-16/SpamShield',
    },
    {
      number: '04',
      title: 'TaskFlow – Task Manager + DAG Visualizer',
      tech: 'JavaScript, HTML/CSS, Canvas API, React UI',
      description: 'Task manager and workflow visualizer with drag-and-drop nodes, save/load graphs, and topological sorting.',
      githubUrl: 'https://github.com/Tharun-M-16/taskmanager',
      liveUrl: 'https://taskmanager-ashy-zeta.vercel.app/',
    },
  ];

  return (
    <section id="projects" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.p 
            className="section-label"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Featured Work
          </motion.p>
          <motion.h2 
            className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Projects
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              index={index}
            />
          ))}
        </div>

        {/* View More Button */}
        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="https://github.com/Tharun-M-16?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-full font-medium transition-all duration-300 hover:shadow-xl relative overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            
            <span className="relative z-10">View More Projects</span>
            <svg 
              className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
