import React from 'react';
import { ShoppingBag, ChevronRight } from 'lucide-react';

const products = [
  {
    name: 'iPhone 11 Pro Max',
    specs: '256GB / UK Used / Pristine Condition',
    price: 'Call for Price',
    img: 'https://images.unsplash.com/photo-1570963904764-fff966562bbd?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Samsung S25 Ultra',
    specs: '512GB / Brand New / Pre-order',
    price: 'Call for Price',
    img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'iPhone 16',
    specs: '128GB - 256GB / Brand New Sealed',
    price: 'Call for Price',
    img: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800'
  }
];

const Products = () => {
  return (
    <section id="products" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Premium <span className="text-gradient-neon">Devices for Sale</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Looking for an upgrade? We sell UK used, foreign used, and brand new devices at unbeatable prices.
          </p>
        </div>

        <div className="grid-3">
          {products.map((product, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '200px', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.5rem', background: '#0a0a0f' }}>
                <img 
                  src={product.img} 
                  alt={product.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = 'https://placehold.co/400x400/101015/00ff88?text=' + product.name.replace(/ /g, '+'); }}
                />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{product.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>{product.specs}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-glass)' }}>
                 <span style={{ fontWeight: 600, color: 'var(--accent-neon-green)' }}>{product.price}</span>
                 <a href="tel:08166433744" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    <ShoppingBag size={16} /> Buy
                 </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
