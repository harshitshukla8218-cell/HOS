import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function SizeGuideModal({ isOpen, onClose }) {
  const [unit, setUnit] = useState('INCHES'); // 'INCHES' or 'CM'

  if (!isOpen) return null;

  const measurements = [
    { size: 'XS', bust: 32, waist: 24, hip: 34, length: 35 },
    { size: 'S',  bust: 34, waist: 26, hip: 36, length: 35.5 },
    { size: 'M',  bust: 36, waist: 28, hip: 38, length: 36 },
    { size: 'L',  bust: 38, waist: 30, hip: 40, length: 36.5 },
    { size: 'XL', bust: 40, waist: 32, hip: 42, length: 37 },
    { size: 'XXL',bust: 42, waist: 34, hip: 44, length: 37.5 }
  ];

  const formatVal = (val) => {
    if (unit === 'CM') {
      return Math.round(val * 2.54);
    }
    return val;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative bg-white w-full max-w-xl p-6 md:p-8 shadow-2xl border border-luxury-charcoal/10 z-10 rounded-sm">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-5 right-5 text-luxury-charcoal/60 hover:text-luxury-charcoal p-1 transition-colors"
          aria-label="Close size guide"
        >
          <X strokeWidth={1.5} size={22} />
        </button>

        {/* Header */}
        <div className="text-center pb-4 mb-5 border-b border-luxury-charcoal/10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-champagne font-semibold block mb-1">
            House of Simons
          </span>
          <h3 className="font-serif text-2xl uppercase tracking-luxury text-luxury-charcoal font-medium">
            Size Guide & Measurements
          </h3>
        </div>

        {/* Unit Selector */}
        <div className="flex items-center justify-between pb-3 mb-4">
          <span className="text-xs uppercase tracking-widest font-medium text-luxury-charcoal/70">
            Standard Measurements
          </span>
          <div className="inline-flex rounded-full bg-luxury-beige/50 p-1 border border-luxury-charcoal/10">
            <button
              type="button"
              onClick={() => setUnit('INCHES')}
              className={`px-3 py-1 text-[11px] font-medium tracking-wider rounded-full transition-all ${
                unit === 'INCHES'
                  ? 'bg-luxury-charcoal text-white shadow-sm'
                  : 'text-luxury-charcoal/70 hover:text-luxury-charcoal'
              }`}
            >
              INCHES
            </button>
            <button
              type="button"
              onClick={() => setUnit('CM')}
              className={`px-3 py-1 text-[11px] font-medium tracking-wider rounded-full transition-all ${
                unit === 'CM'
                  ? 'bg-luxury-charcoal text-white shadow-sm'
                  : 'text-luxury-charcoal/70 hover:text-luxury-charcoal'
              }`}
            >
              CM
            </button>
          </div>
        </div>

        {/* Measurements Table */}
        <div className="overflow-x-auto border border-luxury-charcoal/10 rounded-sm">
          <table className="w-full text-center text-xs">
            <thead>
              <tr className="bg-luxury-beige/40 border-b border-luxury-charcoal/10 text-luxury-charcoal uppercase tracking-wider font-semibold text-[11px]">
                <th className="py-3 px-3">Size</th>
                <th className="py-3 px-3">Bust ({unit})</th>
                <th className="py-3 px-3">Waist ({unit})</th>
                <th className="py-3 px-3">Hip ({unit})</th>
                <th className="py-3 px-3">Length ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-charcoal/5">
              {measurements.map((row) => (
                <tr key={row.size} className="hover:bg-luxury-beige/20 transition-colors">
                  <td className="py-3 px-3 font-semibold text-luxury-charcoal">{row.size}</td>
                  <td className="py-3 px-3 text-luxury-charcoal/80">{formatVal(row.bust)}</td>
                  <td className="py-3 px-3 text-luxury-charcoal/80">{formatVal(row.waist)}</td>
                  <td className="py-3 px-3 text-luxury-charcoal/80">{formatVal(row.hip)}</td>
                  <td className="py-3 px-3 text-luxury-charcoal/80">{formatVal(row.length)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Compact How to Measure Guide */}
        <div className="mt-5 pt-4 border-t border-luxury-charcoal/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-luxury-muted">
          <div>
            <span className="font-semibold text-luxury-charcoal uppercase tracking-wider block text-[10px] mb-0.5">Bust</span>
            <span>Measure around the fullest part of your chest.</span>
          </div>
          <div>
            <span className="font-semibold text-luxury-charcoal uppercase tracking-wider block text-[10px] mb-0.5">Waist</span>
            <span>Measure around your natural waistline.</span>
          </div>
          <div>
            <span className="font-semibold text-luxury-charcoal uppercase tracking-wider block text-[10px] mb-0.5">Hip</span>
            <span>Measure around the fullest part of your hips.</span>
          </div>
        </div>

        {/* Custom Sizing Note */}
        <div className="mt-4 p-3 bg-luxury-champagne/10 border border-luxury-champagne/30 rounded-sm text-center">
          <p className="text-[11px] text-luxury-charcoal font-medium">
            <span className="font-semibold uppercase tracking-wider text-luxury-champagne mr-1.5">Custom Fit:</span>
            Select <span className="font-semibold underline">Customize</span> on any product to enter your exact body measurements for tailored atelier craftsmanship.
          </p>
        </div>

      </div>
    </div>
  );
}
