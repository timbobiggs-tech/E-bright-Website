import React, { useState } from 'react';
import { ChevronRight, Wrench } from 'lucide-react';

const Hero = () => {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px', // account for navbar
      position: 'relative'
    }}>
      <div className="bg-glow-blue" style={{ top: '20%', left: '10%' }}></div>
      <div className="bg-glow-green" style={{ bottom: '10%', right: '10%' }}></div>
      
      <div className="container grid-2" style={{ alignItems: 'center' }}>
        <div style={{ zIndex: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--bg-glass)', borderRadius: '999px', border: '1px solid var(--border-glass)', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--accent-neon-green)' }}>★</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>#1 Phone Repair Brand in Ikeja</span>
          </div>
          
          <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>
            Your Trusted <br />
            <span className="text-gradient-neon">iPhone & Device</span><br />
            Repair Experts
          </h1>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '600px' }}>
            Fast. Reliable. Professional repairs, sales & consultation for iPhones, Samsung, Tecno, Infinix & more right in the heart of Computer Village, Ikeja.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:08166433744" className="btn btn-neon">
               Call Now <ChevronRight size={18} />
            </a>
            <a href="https://wa.me/2348166433744" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Dynamic Hero Image Here */}
          <div className="animate-float" style={{ position: 'relative', zIndex: 5 }}>
            <img 
               src="/hero_bg.png" 
               alt="Premium Tech Devices" 
               style={{ width: '100%', maxWidth: '500px', height: 'auto', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} 
               onError={(e) => { e.target.src = 'https://placehold.co/600x600/101015/00f0ff?text=Tech+Luxury'; }}
            />
          </div>
          
          {/* Decorative floating elements */}
          <div className="glass-panel animate-float" style={{ animationDelay: '-2s', position: 'absolute', top: '10%', right: '-5%', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 10 }}>
             <Wrench size={24} color="var(--accent-neon-blue)" />
             <div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Expert Service</div>
               <div style={{ fontWeight: 600 }}>While you wait</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
