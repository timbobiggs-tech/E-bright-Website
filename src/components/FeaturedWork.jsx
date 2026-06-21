import React from 'react';

const works = [
  {
    title: 'iPhone 14 Pro Screen Repair',
    desc: 'Full screen replacement returning True Tone functionality.',
    img: '/assets/repair_iphone.png'
  },
  {
    title: 'Samsung S22 Ultra',
    desc: 'Precision motherboard repair to restore dead display.',
    img: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'iPhone 16 Series Repairs',
    desc: 'Early access to premium parts for the latest Apple devices.',
    img: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&q=80&w=800'
  }
];

const FeaturedWork = () => {
  return (
    <section id="featured" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 className="heading-lg">Recent <span className="text-gradient-neon">Jobs</span></h2>
            <p style={{ color: 'var(--text-secondary)' }}>See our expert technicians in action.</p>
          </div>
          <a href="https://wa.me/2348166433744" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }}>
            Book a Repair
          </a>
        </div>

        <div className="grid-3">
          {works.map((work, idx) => (
            <div key={idx} className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
              <div style={{ height: '240px', overflow: 'hidden' }}>
                <img 
                  src={work.img} 
                  alt={work.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  onError={(e) => { e.target.src = 'https://placehold.co/600x400/1a1a24/00f0ff?text=' + work.title.replace(/ /g, '+'); }}
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{work.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{work.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
