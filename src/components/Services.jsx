import React from 'react';
import { Smartphone, Battery, Laptop, CheckCircle2, Shield, Settings } from 'lucide-react';

const services = [
  {
    icon: <Smartphone size={32} />,
    title: 'Screen Replacement',
    desc: 'Original & premium screens for iPhone, Samsung, and other brands. Fast turnaround.'
  },
  {
    icon: <Shield size={32} />,
    title: 'Back Glass Repair',
    desc: 'Flawless back glass replacement using advanced laser techniques.'
  },
  {
    icon: <Battery size={32} />,
    title: 'Battery Replacement',
    desc: 'Restore your battery health to 100% with premium replacement parts.'
  },
  {
    icon: <Settings size={32} />,
    title: 'Motherboard Repairs',
    desc: 'Advanced micro-soldering solutions for dead or liquid-damaged devices.'
  },
  {
    icon: <Laptop size={32} />,
    title: 'Laptop & iPad Repairs',
    desc: 'Comprehensive fixes for iPads, MacBooks, and Windows laptops.'
  },
  {
    icon: <CheckCircle2 size={32} />,
    title: 'Device Consultation',
    desc: 'Expert advice on device troubleshooting and upgrade paths.'
  }
];

const Services = () => {
  return (
    <section id="services" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Our Premium <span className="text-gradient-neon">Services</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            We provide fast, reliable, and high-quality repair solutions. Our expert technicians handle everything with precision.
          </p>
        </div>

        <div className="grid-3">
          {services.map((service, idx) => (
            <div key={idx} className="glass-panel" style={{ 
              padding: '2rem', 
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'default',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,240,255,0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{ 
                marginBottom: '1.5rem', 
                color: 'var(--accent-neon-blue)',
                width: '64px', height: '64px',
                borderRadius: '16px',
                background: 'rgba(0,240,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
