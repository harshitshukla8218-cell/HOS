import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, Grid, SlidersHorizontal, Sparkles } from 'lucide-react';
import api from '../utils/api.js';
import ProductCard from '../components/ProductCard.jsx';
import QuickViewModal from '../components/QuickViewModal.jsx';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Active filters from URL query parameters
  const currentCategory = searchParams.get('category') || '';
  const currentCollection = searchParams.get('collection') || '';
  const currentOccasion = searchParams.get('occasion') || '';
  const currentSize = searchParams.get('size') || '';
  const currentColor = searchParams.get('color') || '';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentDiscount = searchParams.get('discount') || '';
  const currentSearch = searchParams.get('search') || '';
  const currentSort = searchParams.get('sort') || 'featured';

  // Available filters configuration
  const categoriesList = ['All', 'Co-ords', 'Dresses', 'Tops', 'Jackets', 'Bottoms'];
  const collectionsList = [
    { label: 'All Collections', value: '' },
    { label: 'Embroidered Collection', value: 'embroidery-collection' },
    { label: 'Print Collection', value: 'print-collection' },
  ];
  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Customize'];
  const colorsList = ['Off White', 'Beige', 'White', 'Blue', 'Sky Blue', 'Black', 'Pink', 'Light Pink', 'Green', 'Yellow', 'Red', 'Orange', 'Maroon', 'Aubergine', 'Multicolor'];

  const priceRanges = [
    { label: 'All Prices', min: '', max: '' },
    { label: 'Under ₹10,000', min: '0', max: '10000' },
    { label: '₹10,000 – ₹20,000', min: '10000', max: '20000' },
    { label: '₹20,000 – ₹30,000', min: '20000', max: '30000' },
    { label: '₹30,000+', min: '30000', max: '' },
  ];

  // Category-wise grouped products
  const coordsProducts = products.filter((p) => (p.category || '').toLowerCase() === 'co-ords');
  const dressesProducts = products.filter((p) => (p.category || '').toLowerCase() === 'dresses');
  const topsProducts = products.filter((p) => (p.category || '').toLowerCase() === 'tops');
  const jacketsProducts = products.filter((p) => (p.category || '').toLowerCase() === 'jackets');
  const bottomsProducts = products.filter(
    (p) => (p.category || '').toLowerCase() === 'bottoms' || (p.category || '').toLowerCase() === 'trousers'
  );

  const categorySections = [
    {
      id: 'co-ords',
      name: 'Co-ord Sets',
      tagline: 'Matching Ensembles',
      description: 'Artfully coordinated fluid pairings crafted for effortless elegance',
      categoryParam: 'Co-ords',
      items: coordsProducts,
    },
    {
      id: 'dresses',
      name: 'Dresses & Gowns',
      tagline: 'Flowing Silhouettes',
      description: 'Refined longline silhouettes, macramé lace detailing, and relaxed maxi cuts',
      categoryParam: 'Dresses',
      items: dressesProducts,
    },
    {
      id: 'tops',
      name: 'Tops & Shirts',
      tagline: 'Artisanal Separates',
      description: 'Watercolor botanicals, delicate sheer needlework, and tailored button-downs',
      categoryParam: 'Tops',
      items: topsProducts,
    },
    {
      id: 'jackets',
      name: 'Jackets & Blazers',
      tagline: 'Statement Layering',
      description: 'Tailored floral blazers, cutwork bomber jackets, and sheer outer layers',
      categoryParam: 'Jackets',
      items: jacketsProducts,
    },
    {
      id: 'bottoms',
      name: 'Bottoms & Trousers',
      tagline: 'Fluid Tailoring',
      description: 'Accordion-pleated trousers, relaxed mocha wide-legs, and embroidered pairings',
      categoryParam: 'Bottoms',
      items: bottomsProducts,
    },
  ].filter((sec) => sec.items.length > 0);

  // Fetch products matching parameters
  useEffect(() => {
    async function loadFilteredProducts() {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (currentCategory) query.append('category', currentCategory);
        if (currentCollection) query.append('collection', currentCollection);
        if (currentOccasion) query.append('occasion', currentOccasion);
        if (currentSize) query.append('size', currentSize);
        if (currentColor) query.append('color', currentColor);
        if (currentMinPrice) query.append('minPrice', currentMinPrice);
        if (currentMaxPrice) query.append('maxPrice', currentMaxPrice);
        if (currentDiscount) query.append('discount', currentDiscount);
        if (currentSearch) query.append('search', currentSearch);
        if (currentSort) query.append('sort', currentSort);

        const data = await api.get(`/products?${query.toString()}`);
        setProducts(data);
      } catch (err) {
        console.error('Error fetching filtered products:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFilteredProducts();
  }, [
    searchParams,
    currentCategory,
    currentCollection,
    currentOccasion,
    currentSize,
    currentColor,
    currentMinPrice,
    currentMaxPrice,
    currentDiscount,
    currentSearch,
    currentSort
  ]);

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Maintain page position
    setSearchParams(params);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
    setShowMobileFilters(false);
  };

  const getCollectionTitle = () => {
    if (currentCollection) {
      const clean = currentCollection.toLowerCase().replace(/-/g, ' ');
      if (clean.includes('embroid')) return 'Embroidered Collection';
      if (clean.includes('print')) return 'Print Collection';
      return clean.replace(/\b\w/g, (c) => c.toUpperCase());
    }
    if (currentCategory) return currentCategory;
    if (currentOccasion) {
      const clean = currentOccasion.replace(/-/g, ' ');
      if (clean.toLowerCase().includes('edit')) return clean.replace(/\b\w/g, (c) => c.toUpperCase());
      return `${clean.replace(/\b\w/g, (c) => c.toUpperCase())} Edit`;
    }
    if (currentSearch) {
      return `Search: "${currentSearch}"`;
    }
    if (currentDiscount === 'true') {
      return "The HOS Sale";
    }
    return 'All Creations';
  };

  // Helper to check if a specific price range is active
  const isPriceActive = (range) => {
    return currentMinPrice === range.min && currentMaxPrice === range.max;
  };

  // Check if a collection filter matches
  const isCollectionActive = (val) => {
    if (!val && !currentCollection) return true;
    if (!val || !currentCollection) return false;
    return currentCollection.toLowerCase().replace(/-/g, ' ') === val.toLowerCase().replace(/-/g, ' ');
  };

  return (
    <div className="bg-atelier-sage/50 min-h-screen font-sans">

      {/* Page Header */}
      <div className="bg-atelier-peach border-b border-luxury-charcoal/5 py-3 md:py-4.5 text-center px-4">
        <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-luxury-champagne font-semibold">
          House of Simons
        </span>
        <h1 className="font-serif text-lg md:text-2xl uppercase tracking-wider text-luxury-charcoal mt-0.5 font-light">
          {getCollectionTitle()}
        </h1>
        <p className="text-[9.5px] text-luxury-muted mt-0.5 uppercase tracking-luxury max-w-md mx-auto leading-relaxed">
          Contemporary silhouettes designed for luxury presence and confidence.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6 flex">

        {/* SIDEBAR FILTERS (Desktop) */}
        <aside className="w-64 flex-none pr-8 hidden lg:block border-r border-luxury-charcoal/5">
          <div className="flex justify-between items-center pb-4 mb-6 border-b border-luxury-charcoal/10">
            <span className="text-xs uppercase tracking-luxury font-semibold text-luxury-charcoal">Filters</span>
            <button onClick={clearAllFilters} className="text-[10px] uppercase tracking-luxury text-luxury-muted hover:text-luxury-charcoal">
              Clear All
            </button>
          </div>

          {/* Collection Filter */}
          <div className="mb-8">
            <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Collection / Section</h4>
            <div className="space-y-2">
              {collectionsList.map((col) => (
                <button
                  key={col.label}
                  onClick={() => updateFilter('collection', isCollectionActive(col.value) && col.value ? '' : col.value)}
                  className={`block text-xs text-left w-full transition-colors ${
                    isCollectionActive(col.value)
                      ? 'text-luxury-champagne font-semibold'
                      : 'text-luxury-muted hover:text-luxury-charcoal'
                  }`}
                >
                  {col.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Category</h4>
            <div className="space-y-2">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => updateFilter('category', currentCategory === cat ? '' : cat)}
                  className={`block text-xs text-left w-full transition-colors ${
                    currentCategory === cat ? 'text-luxury-champagne font-semibold' : 'text-luxury-muted hover:text-luxury-charcoal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div className="mb-8">
            <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Size</h4>
            <div className="flex flex-wrap gap-1.5">
              {sizesList.map((size) => (
                <button
                  key={size}
                  onClick={() => updateFilter('size', currentSize === size ? '' : size)}
                  className={`border text-[10px] font-medium min-w-[32px] h-8 px-2 flex items-center justify-center rounded-sm transition-all uppercase tracking-wider ${
                    currentSize === size
                      ? 'border-luxury-charcoal bg-luxury-charcoal text-white'
                      : 'border-luxury-charcoal/10 hover:border-luxury-charcoal bg-white text-luxury-charcoal'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mb-8">
            <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Price Range</h4>
            <div className="space-y-2">
              {priceRanges.map((range) => (
                <button
                  key={range.label}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    if (range.min) params.set('minPrice', range.min); else params.delete('minPrice');
                    if (range.max) params.set('maxPrice', range.max); else params.delete('maxPrice');
                    setSearchParams(params);
                  }}
                  className={`block text-xs text-left w-full transition-colors ${
                    isPriceActive(range) ? 'text-luxury-champagne font-semibold' : 'text-luxury-muted hover:text-luxury-charcoal'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Colors Filter */}
          <div className="mb-8">
            <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Color</h4>
            <div className="flex flex-wrap gap-2">
              {colorsList.map((col) => (
                <button
                  key={col}
                  onClick={() => updateFilter('color', currentColor === col ? '' : col)}
                  className={`px-2 py-1 border text-[9px] uppercase tracking-wider rounded-sm transition-all ${
                    currentColor === col
                      ? 'border-luxury-charcoal bg-luxury-charcoal text-white font-medium'
                      : 'border-luxury-charcoal/10 hover:border-luxury-charcoal bg-white text-luxury-charcoal'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Sale Toggle */}
          <div className="mb-8">
            <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-luxury-charcoal uppercase tracking-luxury">
              <input
                type="checkbox"
                checked={currentDiscount === 'true'}
                onChange={(e) => updateFilter('discount', e.target.checked ? 'true' : '')}
                className="w-4 h-4 border-luxury-charcoal/20 focus:ring-luxury-champagne rounded"
              />
              <span className="font-semibold text-red-700">Sale & Discounts</span>
            </label>
          </div>
        </aside>

        {/* PRODUCTS AREA */}
        <main className="min-w-0 flex-1 pl-0 lg:pl-8">

          {/* Top Category Tabs Switcher */}
          <div className="flex flex-wrap items-center gap-2 mb-3 pb-3 border-b border-luxury-charcoal/10">
            {categoriesList.map((cat) => {
              const isSelected = (!currentCategory && cat === 'All') || (currentCategory.toLowerCase() === cat.toLowerCase());
              return (
                <button
                  key={cat}
                  onClick={() => updateFilter('category', cat === 'All' ? '' : cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-luxury rounded-sm transition-all font-medium ${
                    isSelected
                      ? 'bg-luxury-charcoal text-white shadow-xs'
                      : 'bg-white border border-luxury-charcoal/15 text-luxury-charcoal hover:border-luxury-charcoal'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              );
            })}
          </div>

          {/* Top Controls Row */}
          <div className="flex flex-wrap justify-between items-center gap-y-2 mb-4 pb-3 border-b border-luxury-charcoal/5">
            <div className="text-xs text-luxury-muted uppercase tracking-luxury">
              {products.length} {products.length === 1 ? 'Creation' : 'Creations'} Total
            </div>

            {/* Filter Toggle on Mobile */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden text-xs uppercase tracking-luxury text-luxury-charcoal flex items-center space-x-1.5 border border-luxury-charcoal/15 px-3 py-1.5 bg-white rounded-sm"
              >
                <SlidersHorizontal size={14} />
                <span>Filters</span>
              </button>

              {/* Sorting selector */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-luxury-muted uppercase tracking-luxury hidden md:inline">Sort:</span>
                <select
                  value={currentSort}
                  onChange={(e) => updateFilter('sort', e.target.value)}
                  className="bg-transparent border-none text-luxury-charcoal font-semibold uppercase tracking-luxury text-[11px] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Loading Skeleton */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse flex flex-col space-y-4">
                  <div className="aspect-[3/4] bg-luxury-beige rounded-sm"></div>
                  <div className="h-4 bg-luxury-beige w-2/3"></div>
                  <div className="h-4 bg-luxury-beige w-1/3"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20 bg-white border border-luxury-charcoal/5 rounded-sm px-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-champagne font-semibold block mb-2">
                House of Simons Atelier
              </span>
              <p className="font-serif text-xl text-luxury-charcoal">
                {currentCategory ? `No ${currentCategory} available currently` : 'No creations found matching filters'}
              </p>
              <p className="text-xs text-luxury-muted mt-2 max-w-md mx-auto uppercase tracking-luxury">
                New designer pieces and upcoming releases are in production. Explore our signature Co-ord sets and dresses.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={() => updateFilter('category', 'Co-ords')}
                  className="bg-luxury-charcoal hover:bg-luxury-champagne text-white text-xs uppercase tracking-luxury px-6 py-3 transition-colors duration-300 rounded-sm"
                >
                  View Co-ord Sets
                </button>
                <button
                  onClick={clearAllFilters}
                  className="border border-luxury-charcoal/20 text-luxury-charcoal hover:border-luxury-charcoal text-xs uppercase tracking-luxury px-6 py-3 transition-colors duration-300 rounded-sm"
                >
                  View All Collections
                </button>
              </div>
            </div>
          ) : currentCollection ? (
            /* SINGLE COLLECTION VIEW */
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-luxury-charcoal/10 pb-2.5 mb-5 gap-2">
                <div>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-luxury-champagne font-semibold block">
                    {currentCollection.toLowerCase().includes('embroid') ? 'Artisanal Craftsmanship' : 'Signature Motifs'}
                  </span>
                  <h2 className="font-serif text-xl md:text-2xl text-luxury-charcoal uppercase tracking-wider font-light mt-1">
                    {getCollectionTitle()}
                  </h2>
                  <p className="text-[11px] text-luxury-muted uppercase tracking-luxury mt-1 font-light">
                    {currentCollection.toLowerCase().includes('embroid')
                      ? 'Handcrafted intricate needlework, delicate laces, and textured silhouettes'
                      : 'Vibrant watercolor botanicals, abstract geometries & contemporary sets'}
                  </p>
                </div>
                <div className="text-[11px] uppercase tracking-luxury text-luxury-muted font-medium">
                  {products.length} {products.length === 1 ? 'Creation' : 'Creations'}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-5">
                {products.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onQuickView={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* SEPARATED SECTIONS VIEW (CATEGORY-WISE) */
            <div className="space-y-8">
              {categorySections.map((sec) => (
                <section key={sec.id}>
                  <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-luxury-charcoal/10 pb-2.5 mb-5 gap-2">
                    <div>
                      <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-luxury-champagne font-semibold block">
                        {sec.tagline}
                      </span>
                      <h2 className="font-serif text-xl md:text-2xl text-luxury-charcoal uppercase tracking-wider font-light mt-1">
                        {sec.name}
                      </h2>
                      <p className="text-[11px] text-luxury-muted uppercase tracking-luxury mt-1 font-light">
                        {sec.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-[11px] uppercase tracking-luxury text-luxury-muted font-medium">
                        {sec.items.length} {sec.items.length === 1 ? 'Creation' : 'Creations'}
                      </span>
                      <button
                        onClick={() => updateFilter('category', sec.categoryParam)}
                        className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-semibold border-b border-luxury-charcoal/30 hover:border-luxury-charcoal pb-0.5"
                      >
                        View Only {sec.name} &rarr;
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-5">
                    {sec.items.map((product) => (
                      <ProductCard
                        key={product._id}
                        product={product}
                        onQuickView={(p) => setSelectedProduct(p)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* MOBILE FILTERS DRAWER */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setShowMobileFilters(false)}></div>
          <div className="relative w-4/5 max-w-sm bg-luxury-ivory h-full shadow-2xl z-10 flex flex-col p-6 overflow-y-auto">
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-luxury-charcoal/10">
              <span className="text-xs uppercase tracking-luxury font-semibold text-luxury-charcoal">Filters</span>
              <button onClick={() => setShowMobileFilters(false)} className="text-luxury-charcoal">
                <X size={20} />
              </button>
            </div>

            {/* Mobile Collections */}
            <div className="mb-6">
              <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Collection / Section</h4>
              <div className="flex flex-wrap gap-2">
                {collectionsList.map((col) => (
                  <button
                    key={col.label}
                    onClick={() => updateFilter('collection', isCollectionActive(col.value) && col.value ? '' : col.value)}
                    className={`px-3 py-1.5 border text-xs tracking-wide rounded-sm transition-colors ${
                      isCollectionActive(col.value) ? 'bg-luxury-charcoal text-white' : 'border-luxury-charcoal/10 bg-white text-luxury-charcoal'
                    }`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Categories */}
            <div className="mb-6">
              <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Category</h4>
              <div className="flex flex-wrap gap-2">
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => updateFilter('category', currentCategory === cat ? '' : cat)}
                    className={`px-3 py-1.5 border text-xs tracking-wide rounded-sm transition-colors ${
                      currentCategory === cat ? 'bg-luxury-charcoal text-white' : 'border-luxury-charcoal/10 bg-white text-luxury-charcoal'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Sizes */}
            <div className="mb-6">
              <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Size</h4>
              <div className="flex flex-wrap gap-2">
                {sizesList.map((size) => (
                  <button
                    key={size}
                    onClick={() => updateFilter('size', currentSize === size ? '' : size)}
                    className={`border text-xs font-semibold min-w-[32px] h-8 px-2 flex items-center justify-center rounded-sm uppercase tracking-wider ${
                      currentSize === size ? 'bg-luxury-charcoal text-white' : 'border-luxury-charcoal/10 bg-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Prices */}
            <div className="mb-6">
              <h4 className="text-[10px] uppercase tracking-luxury text-luxury-charcoal font-semibold mb-3">Price Range</h4>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <button
                    key={range.label}
                    onClick={() => {
                      const params = new URLSearchParams(searchParams);
                      if (range.min) params.set('minPrice', range.min); else params.delete('minPrice');
                      if (range.max) params.set('maxPrice', range.max); else params.delete('maxPrice');
                      setSearchParams(params);
                    }}
                    className={`block text-xs text-left w-full py-1.5 transition-colors ${
                      isPriceActive(range) ? 'text-luxury-champagne font-semibold' : 'text-luxury-muted'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-luxury-charcoal uppercase tracking-luxury">
                <input
                  type="checkbox"
                  checked={currentDiscount === 'true'}
                  onChange={(e) => updateFilter('discount', e.target.checked ? 'true' : '')}
                  className="w-4 h-4 border-luxury-charcoal/20 focus:ring-luxury-champagne rounded"
                />
                <span className="font-semibold text-red-700">Sale & Discounts</span>
              </label>
            </div>

            <div className="mt-auto space-y-3">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-luxury-charcoal text-white text-xs uppercase tracking-luxury py-3 font-semibold rounded-sm"
              >
                Apply Filters
              </button>
              <button
                onClick={clearAllFilters}
                className="w-full border border-luxury-charcoal text-luxury-charcoal text-xs uppercase tracking-luxury py-3 font-semibold rounded-sm"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal Overlay */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

    </div>
  );
}