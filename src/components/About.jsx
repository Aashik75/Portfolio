import React from 'react';
import { BookOpen, Award, Code, Server, ShieldCheck } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "Bachelor Degree",
      major: "Software Engineering (Cyber Security Major)",
      institution: "Daffodil International University",
      year: "2026 (Expected)"
    },
    {
      degree: "Higher Secondary",
      major: "Science",
      institution: "Royal Media College, Mymensingh",
      year: "2021"
    },
    {
      degree: "Secondary",
      major: "Science",
      institution: "Premier Ideal High School, Mymensingh",
      year: "2019"
    }
  ];

  const skills = [
    {
      category: "Penetration Testing",
      icon: <ShieldCheck size={24} />,
      items: ["Nmap", "Zenmap", "Burp Suite", "Metasploit", "OpenVAS"]
    },
    {
      category: "Digital Forensics & Net",
      icon: <Server size={24} />,
      items: ["Wireshark", "Autopsy", "FTK"]
    },
    {
      category: "Security Concepts",
      icon: <Award size={24} />,
      items: ["Vulnerability Assessment", "Network Scanning", "Web App Testing", "Malware Analysis"]
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">About Me</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="about-grid">
          <div className="about-content glass-card p-6">
            <h3 className="card-title"><BookOpen className="inline-icon" /> Education</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>{edu.degree}</h4>
                    <span className="timeline-year text-mono">{edu.year}</span>
                    <p className="timeline-inst">{edu.institution}</p>
                    {edu.major && <p className="timeline-major">{edu.major}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-content">
            <h3 className="card-title mb-4"><Code className="inline-icon" /> Technical Skills</h3>
            <div className="skills-grid">
              {skills.map((skillGroup, index) => (
                <div key={index} className="skill-card glass-card p-6 hover-glow">
                  <div className="skill-icon-wrapper text-gradient">
                    {skillGroup.icon}
                  </div>
                  <h4>{skillGroup.category}</h4>
                  <div className="skill-chips mt-4">
                    {skillGroup.items.map((item, i) => (
                      <span key={i} className="skill-chip">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bio-card glass-card p-6 mt-6">
              <p>
                Currently, I am pursuing my Bachelor's degree. Through my studies, I am developing a strong foundation in programming, system security, and analytical problem-solving.
                <br/><br/>
                My main interests lie in cybersecurity, particularly Ethical Hacking, malware analysis, and ransomware detection. I actively practice using industry-standard tools to strengthen my practical security skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
