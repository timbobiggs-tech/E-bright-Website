import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 100,
      transition: 'all 0.3s ease',
      background: scrolled ? 'var(--bg-glass)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border-glass)' : '1px solid transparent',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Logo placeholder, will be replaced with actual logo */}
          <div style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: "'Outfit', sans-serif" }}>
            E-<span className="text-gradient-neon">Bright</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
          <a href="#services" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>Services</a>
          <a href="#featured" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>Featured Work</a>
          <a href="#products" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>Shop</a>
          <a href="#contact" className="btn btn-neon">
            <Phone size={18} /> Call Now
          </a>
        </div>

        <style>{`
          @media (min-width: 768px) {
            .desktop-menu { display: flex !important; }
            .mobile-menu-btn { display: none !important; }
          }
        `}</style>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" 
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Full */}
      {mobileMenuOpen && (
        <div className="glass-panel" style={{
          position: 'absolute',
          top: '100%',
          left: '5%',
          right: '5%',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          marginTop: '0.5rem'
        }}>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Services</a>
          <a href="#featured" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Featured Work</a>
          <a href="#products" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Shop</a>
          <a href="tel:08166433744" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary" style={{ justifyContent: 'center' }}>
            <Phone size={18} /> Call 0816 643 3744
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
