import React from 'react';
import { Phone, MapPin, Globe, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <footer id="contact" style={{ backgroundColor: '#000000', paddingTop: '6rem', position: 'relative', borderTop: '1px solid var(--border-glass)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-xl" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: '1.5rem' }}>Fix Your Device Today!</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:08166433744" className="btn btn-neon" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              <Phone size={20} /> Call Now
            </a>
            <a href="https://wa.me/2348166433744" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem', background: '#25D366', color: '#fff' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width={24} /> WhatsApp Chat
            </a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: "'Outfit', sans-serif", marginBottom: '1.5rem' }}>
              E-<span className="text-gradient-neon">Bright</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Your premium destination for high-end device repairs, sales, and professional consultation in Ikeja, Lagos.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" className="glass-panel" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: 'white' }}>
                <Globe size={18} />
              </a>
              <a href="#" className="glass-panel" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: 'white' }}>
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
             <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Contact Info</h3>
             <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                 <Phone size={20} color="var(--accent-neon-blue)" /> 0816 643 3744
               </li>
               <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                 <MapPin size={20} color="var(--accent-neon-blue)" /> Bonfel Plaza, Pepple Street,<br/>Computer Village, Ikeja
               </li>
             </ul>
          </div>

          <div className="glass-panel" style={{ overflow: 'hidden', padding: 0, height: '200px', borderRadius: '16px' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15854.7648358!2d3.336184!3d6.589839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b921bd8a52655%3A0xe54eefeafce960e6!2sComputer%20Village%2C%20Ikeja%20101233%2C%20Lagos!5e0!3m2!1sen!2sng!4v1713020000000!5m2!1sen!2sng" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Computer Village"
            ></iframe>
          </div>

        </div>

        <div style={{ textAlign: 'center', padding: '2rem 0', borderTop: '1px solid var(--border-glass)', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} E-Bright iPhone Solution "N" Repair. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Contact;
