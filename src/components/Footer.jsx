import React from 'react';
import { Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer bg-primary py-8 border-t border-glass">
      <div className="container text-center flex-col items-center gap-4">
        <a href="#home" className="logo inline-flex items-center gap-2">
          <Shield className="logo-icon text-gradient" size={24} />
          <span className="text-mono">Md. Ashik Ullah<span className="blink text-accent-primary">_</span></span>
        </a>
        <p className="text-muted mt-2">
          &copy; {new Date().getFullYear()} Md. Ashik Ullah. All rights reserved.
        </p>
        <p className="text-muted text-sm">
          Aspiring Cybersecurity Analyst & Ethical Hacker
        </p>
      </div>
    </footer>
  );
};

export default Footer;
