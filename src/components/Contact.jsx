import React from 'react';
import { Mail, Facebook, Send, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-header text-center flex-col items-center">
          <h2 className="section-title text-gradient">Get In Touch</h2>
          <div className="section-line"></div>
          <p className="mt-4 text-muted">
            If you have any questions, project inquiries, or collaboration opportunities, feel free to reach out.<br/>
            I'm always excited to explore new ideas and contribute to meaningful projects.
          </p>
        </div>

        <div className="contact-grid mt-12">
          
          {/* Contact Info Cards */}
          <div className="contact-info flex-col gap-6">
            <a href="mailto:ashik2305341611@diu.edu.bd" className="contact-card glass-card p-6 flex items-center gap-4 hover-glow">
              <div className="icon-box text-gradient">
                <Mail size={28} />
              </div>
              <div>
                <h4 className="text-secondary mb-1">Email</h4>
                <p>ashik2305341611@diu.edu.bd</p>
              </div>
            </a>
            
            <a href="https://www.facebook.com/ashik.no.9a" target="_blank" rel="noopener noreferrer" className="contact-card glass-card p-6 flex items-center gap-4 hover-glow">
              <div className="icon-box text-gradient">
                <Facebook size={28} />
              </div>
              <div>
                <h4 className="text-secondary mb-1">Facebook</h4>
                <p>Md. Ashik Ullah</p>
              </div>
            </a>

            <div className="contact-card glass-card p-6 flex items-center gap-4">
              <div className="icon-box text-gradient">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="text-secondary mb-1">Location</h4>
                <p>Daffodil International University<br/>Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Contact Form Wrapper */}
          <div className="contact-form-wrapper glass-card p-8">
            <h3 className="mb-6">Send Me a Message</h3>
            <form className="contact-form flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">FullName</label>
                <input type="text" id="name" placeholder="John Doe" className="form-input" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" className="form-input" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" placeholder="How can I help you?" className="form-input"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full mt-2">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
