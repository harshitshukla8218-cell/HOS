import React from 'react';
import { Link } from 'react-router-dom';

export default function MegaMenu({ activeTab, onClose }) {
  if (!activeTab) return null;

  const categories = [
    { name: 'All Collections', link: '/shop' },
    { name: 'Co-ords', link: '/shop?category=Co-ords' },
    { name: 'Dresses', link: '/shop?category=Dresses' },
    { name: 'Tops & Shirts', link: '/shop?category=Tops' },
    { name: 'Jackets & Blazers', link: '/shop?category=Jackets' },
    { name: 'Bottoms & Trousers', link: '/shop?category=Bottoms' },
  ];

  const collections = [
    { name: 'New Arrivals', link: '/shop?collection=new-arrivals' },
    { name: 'Signature Co-ords', link: '/shop?category=Co-ords' },
    { name: 'Embroidered Collection', link: '/shop?collection=embroidery-collection' },
    { name: 'Print Collection', link: '/shop?collection=print-collection' },
    { name: 'Resort & Vacation', link: '/shop?occasion=vacation' },
  ];

  const occasions = [
    { name: 'Evening & Soiree', link: '/shop?occasion=evening' },
    { name: 'Wedding Guest', link: '/shop?occasion=wedding-guest' },
    { name: 'Brunch & Daytime', link: '/shop?occasion=brunch' },
    { name: 'Party & Celebration', link: '/shop?occasion=party' },
    { name: 'Casual Chic', link: '/shop?occasion=workwear' },
  ];

  return (
    <div 
      className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-luxury-charcoal/10 shadow-lg z-40 transition-all duration-200 font-sans py-4 px-6 md:px-12 hidden md:block"
      onMouseLeave={onClose}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-4 gap-6 items-start">
        {/* Column 1: Categories */}
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-luxury-charcoal font-semibold border-b border-luxury-charcoal/10 pb-1.5 mb-2.5">
            Categories
          </h4>
          <ul className="space-y-1 text-xs">
            {categories.map((item) => (
              <li key={item.name}>
                <Link 
                  to={item.link} 
                  onClick={onClose}
                  className="text-luxury-charcoal/70 hover:text-luxury-champagne hover:translate-x-0.5 inline-block transition-all duration-150 py-0.5"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Collections */}
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-luxury-charcoal font-semibold border-b border-luxury-charcoal/10 pb-1.5 mb-2.5">
            Curated Collections
          </h4>
          <ul className="space-y-1 text-xs">
            {collections.map((item) => (
              <li key={item.name}>
                <Link 
                  to={item.link} 
                  onClick={onClose}
                  className="text-luxury-charcoal/70 hover:text-luxury-champagne hover:translate-x-0.5 inline-block transition-all duration-150 py-0.5"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Occasions */}
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-luxury-charcoal font-semibold border-b border-luxury-charcoal/10 pb-1.5 mb-2.5">
            Occasion Edit
          </h4>
          <ul className="space-y-1 text-xs">
            {occasions.map((item) => (
              <li key={item.name}>
                <Link 
                  to={item.link} 
                  onClick={onClose}
                  className="text-luxury-charcoal/70 hover:text-luxury-champagne hover:translate-x-0.5 inline-block transition-all duration-150 py-0.5"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Compact Visual Feature Card */}
        <div className="flex flex-col justify-center">
          <Link 
            to="/shop?collection=new-arrivals" 
            onClick={onClose}
            className="group relative block overflow-hidden rounded bg-luxury-beige h-24 border border-luxury-charcoal/5"
          >
            <img 
              src="/images/catalog/hos-prod-01/788B2B4B-BE28-40D4-A072-E6E6E20E0A67.png" 
              alt="New Season HOS" 
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center p-2 text-center">
              <span className="text-[8px] uppercase tracking-[0.25em] text-white/90 font-medium mb-0.5">
                New Season 2026
              </span>
              <span className="text-[11px] uppercase tracking-widest text-white font-semibold border-b border-white pb-0.5">
                Explore Edit &rarr;
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
