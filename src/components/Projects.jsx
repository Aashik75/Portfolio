import React from 'react';
import { Github, ExternalLink, Cpu, ShieldAlert, Database, ShoppingCart } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "WiseCart",
      subtitle: "Smart Shopping Comparison Platform",
      desc: "A comprehensive e-commerce comparison platform that helps users find the best prices across multiple online stores. Features product comparison, user authentication, and automated web scraping.",
      icon: <ShoppingCart size={24} />,
      github: "https://github.com/lazy-sharaf/WiseCart"
    },
    {
      title: "Hotel Management System",
      subtitle: "Java Desktop Application",
      desc: "An easy-to-use management system Java application for Hotels. Provides options to check available rooms (AC/Non-AC, window view).",
      icon: <Database size={24} />,
      github: "https://github.com/Aashik75/Hotel-Management-System"
    },
    {
      title: "Madrasa Management Database",
      subtitle: "Database System",
      desc: "Built a management system with MySQL database to work flawlessly with provided madrasa management requirements.",
      icon: <Database size={24} />,
      github: null
    }
  ];

  return (
    <section id="projects" className="section-padding bg-alt">
      <div className="container">
        
        {/* Research Spotlight */}
        <div className="research-spotlight glass-card mb-12">
          <div className="research-content flex-col gap-4">
            <div className="badge badge-accent"><Cpu size={14}/> Research Thesis</div>
            <h3 className="research-title">Hybrid Ransomware Detection Framework</h3>
            <p className="research-subtitle text-mono">Integrating YARA Signatures and Random Forest Classification</p>
            <p className="research-desc">
              My research focuses on developing a hybrid ransomware detection system that combines signature-based detection (YARA rules) with machine learning behavioral analysis (Random Forest).
              <br/><br/>
              <strong>Goal:</strong> Detect ransomware before file encryption begins and reduce zero-day ransomware attacks.
            </p>
            <div className="tech-stack mt-4">
              <span className="skill-chip">Python</span>
              <span className="skill-chip">Random Forest</span>
              <span className="skill-chip">YARA Rules</span>
              <span className="skill-chip">Telemetry Dataset Analysis</span>
            </div>
            <ShieldAlert className="watermark-icon" size={120} />
          </div>
        </div>

        <div className="section-header mt-12">
          <h2 className="section-title text-gradient">Featured Projects</h2>
          <div className="section-line"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card glass-card p-6 flex-col gap-4 hover-glow">
              <div className="project-header flex-between">
                <div className="project-icon-wrapper text-gradient">
                  {project.icon}
                </div>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <Github size={20} />
                  </a>
                )}
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <span className="project-subtitle text-mono mt-1">{project.subtitle}</span>
                <p className="mt-3 text-muted">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
