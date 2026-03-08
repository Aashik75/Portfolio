import React from 'react';
import { Terminal, Shield, Lock, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      {/* Decorative Background Elements */}
      <div className="hero-glow"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge glass-card fade-in">
            <span className="status-dot"></span>
            Ready for Opportunities
          </div>
          
          <h1 className="hero-title fade-in-delay-1">
            Hi, I'm <br />
            <span className="text-gradient">Md. Ashik Ullah</span>
          </h1>
          
          <h2 className="hero-subtitle text-mono fade-in-delay-2">
            &gt; Aspiring Cybersecurity Analyst_ <br/>
            &gt; Ethical Hacker_
          </h2>
          
          <p className="hero-description fade-in-delay-3">
            BSc in Software Engineering (Cyber Security Major) @ Daffodil International University. 
            Passionate about securing digital infrastructures, malware analysis, and hybrid AI ransomware detection.
          </p>
          
          <div className="hero-cta fade-in-delay-4">
            <a href="#projects" className="btn btn-primary">
              <Terminal size={18} />
              View Projects
            </a>
            <a href="#contact" className="btn btn-secondary glass-card">
              <Shield size={18} />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual fade-in-delay-5">
          <div className="cyber-circle">
            <Lock className="cyber-icon" size={64} />
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <a href="#about" aria-label="Scroll down">
          <ChevronDown className="animate-bounce" size={32} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
