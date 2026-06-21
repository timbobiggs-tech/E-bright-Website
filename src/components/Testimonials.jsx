import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Christy Olunma",
    role: "Verified Customer",
    text: "Best place for your phone solution. They fixed my iPhone 14 Pro Max screen in under an hour and it looks brand new. Highly recommended in Ikeja!"
  },
  {
    name: "Emmanuel David",
    role: "Regular Client",
    text: "Bought a UK used iPhone 11 Pro Max here 6 months ago and it works perfectly. Their transparency and customer service is unmatched."
  },
  {
    name: "Sarah T.",
    role: "Verified Customer",
    text: "My Samsung S22 Ultra had a motherboard issue that 3 other engineers couldn't fix. E-Bright solved it in two days. Experts indeed."
  }
];

const Testimonials = () => {
  return (
    <section style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-glow-green" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', opacity: 0.5 }}></div>
      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">What Our <span className="text-gradient-neon">Clients Say</span></h2>
          <p style={{ color: 'var(--text-secondary)' }}>Don't just take our word for it.</p>
        </div>

        <div className="grid-3">
          {testimonials.map((test, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
              <Quote size={32} color="var(--accent-neon-blue)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <p style={{ fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem', flex: 1, fontStyle: 'italic' }}>"{test.text}"</p>
              
              <div>
                <div style={{ display: 'flex', gap: '0.25rem', color: '#fbbf24', marginBottom: '0.5rem' }}>
                  <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
                </div>
                <div style={{ fontWeight: 600 }}>{test.name}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{test.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
