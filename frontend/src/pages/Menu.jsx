import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, SlidersHorizontal, Flame, Sparkles, X, Clock, Calendar, Heart } from 'lucide-react';
import MenuCard from '../components/MenuCard';
import StarRating from '../components/StarRating';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [vegFilter, setVegFilter] = useState('');
  const [spiceFilter, setSpiceFilter] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // Modal State
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sync category state with search query param
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat !== null) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory) queryParams.append('category', selectedCategory);
        if (search) queryParams.append('search', search);
        if (vegFilter) queryParams.append('vegNonVeg', vegFilter);
        if (spiceFilter) queryParams.append('spiceLevel', spiceFilter);
        if (sortBy) queryParams.append('sort', sortBy);

        const { data } = await axios.get(`/api/products?${queryParams.toString()}`);
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
      setLoading(false);
    };

    const timer = setTimeout(() => {
      fetchProducts();
    }, 300); // Debounce search

    return () => clearTimeout(timer);
  }, [selectedCategory, search, vegFilter, spiceFilter, sortBy]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setSearchParams(cat ? { category: cat } : {});
  };

  const categoriesList = ['Chef Egg Special', 'Rice', 'Add-ons', 'Cold Drinks'];

  return (
    <div className="bg-dark-obsidian min-h-screen py-12 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-white tracking-wide font-display text-gradient-gold">
            CHEF EGG SPECIAL MENU
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-2">
            Bilimora's Premium Eggs - Handcrafted with Passion & Sealed with Luxury
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="glass-panel p-6 rounded-3xl border border-yellow-500/10 mb-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search dishes (e.g. Garib Rath, Tikka...)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 hover:border-yellow-400/30 focus:border-yellow-400 rounded-full py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Veg/Egg/NonVeg Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setVegFilter(vegFilter === 'Veg' ? '' : 'Veg')}
                className={`flex-1 py-3 px-4 rounded-full text-xs font-bold border transition-all ${
                  vegFilter === 'Veg'
                    ? 'bg-green-500/20 text-green-400 border-green-500/30'
                    : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'
                }`}
              >
                Veg Only
              </button>
              <button
                onClick={() => setVegFilter(vegFilter === 'Eggitarian' ? '' : 'Eggitarian')}
                className={`flex-1 py-3 px-4 rounded-full text-xs font-bold border transition-all ${
                  vegFilter === 'Eggitarian'
                    ? 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30'
                    : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'
                }`}
              >
                Eggs Only
              </button>
            </div>

            {/* Sorting */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-white/5 border border-white/10 hover:border-yellow-400/30 focus:border-yellow-400 rounded-full py-3 px-5 text-sm text-gray-300 focus:outline-none transition-colors"
              >
                <option value="popular" className="bg-dark-card text-white">Popular Near You</option>
                <option value="rating" className="bg-dark-card text-white">Top Rated (⭐ 4.9)</option>
                <option value="price_asc" className="bg-dark-card text-white">Price: Low to High</option>
                <option value="price_desc" className="bg-dark-card text-white">Price: High to Low</option>
              </select>
            </div>

          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
            <button
              onClick={() => handleCategorySelect('')}
              className={`py-2 px-5 rounded-full text-xs font-extrabold transition-all ${
                selectedCategory === ''
                  ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/10'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              All Dishes
            </button>
            {categoriesList.map((cat, index) => (
              <button
                key={index}
                onClick={() => handleCategorySelect(cat)}
                className={`py-2 px-5 rounded-full text-xs font-extrabold transition-all ${
                  selectedCategory === cat
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/10'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Menu Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="glass-panel h-96 rounded-2xl animate-pulse flex flex-col justify-between p-6">
                <div className="bg-white/5 w-full h-40 rounded-xl"></div>
                <div className="bg-white/5 w-3/4 h-6 rounded-md my-4"></div>
                <div className="bg-white/5 w-1/2 h-4 rounded-md"></div>
                <div className="flex justify-between items-center mt-6">
                  <div className="bg-white/5 w-1/4 h-8 rounded-md"></div>
                  <div className="bg-white/5 w-1/3 h-10 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl block mb-4">🔍</span>
            <p className="text-gray-400 text-sm">No items found matching your filters. Try clearing them.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <MenuCard
                key={product._id}
                product={product}
                onViewDetails={(prod) => setSelectedProduct(prod)}
              />
            ))}
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-panel border border-yellow-500/20 max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Header */}
            <div className="h-48 bg-neutral-900 flex items-center justify-center text-6xl relative select-none">
              {selectedProduct.category === 'Cold Drinks' ? '🥤' : selectedProduct.category === 'Rice' ? '🍛' : selectedProduct.category === 'Add-ons' ? '🫓' : '🍳'}
            </div>

            {/* Modal Scroll Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              
              {/* Header Title */}
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="flex gap-2 items-center mb-1">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-yellow-400/10 text-yellow-400 border border-yellow-500/20">
                      {selectedProduct.category}
                    </span>
                    {selectedProduct.isChefRecommended && (
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                        Chef Choice
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-extrabold text-white font-display">
                    {selectedProduct.name}
                  </h2>
                </div>
                <span className="text-yellow-400 font-extrabold text-2xl font-display">
                  ₹{selectedProduct.price}
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <StarRating rating={selectedProduct.rating} size={15} />
                <span className="text-xs text-gray-400 font-bold">
                  {selectedProduct.rating} ({selectedProduct.numReviews} Verified Reviews)
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Nutrition & Specs */}
              <div className="grid grid-cols-3 gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Calories</span>
                  <span className="text-white font-extrabold font-display text-sm md:text-base">
                    {selectedProduct.calories} kcal
                  </span>
                </div>
                <div className="border-x border-white/5">
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Protein</span>
                  <span className="text-white font-extrabold font-display text-sm md:text-base">
                    {selectedProduct.protein}g
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Prep Time</span>
                  <span className="text-white font-extrabold font-display text-sm md:text-base">
                    {selectedProduct.preparationTime} mins
                  </span>
                </div>
              </div>

              {/* Ingredients */}
              {selectedProduct.ingredients && selectedProduct.ingredients.length > 0 && (
                <div>
                  <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Ingredients</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.ingredients.map((ing, i) => (
                      <span key={i} className="text-xs bg-white/5 border border-white/5 text-gray-300 px-3 py-1.5 rounded-full">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Pairings & Slogans */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/5 pt-5 text-xs">
                {selectedProduct.bestPairing && (
                  <div>
                    <h5 className="text-yellow-400 font-bold mb-1">Best Paired With</h5>
                    <p className="text-gray-400">{selectedProduct.bestPairing}</p>
                  </div>
                )}
                <div>
                  <h5 className="text-yellow-400 font-bold mb-1">Branding Tag</h5>
                  <p className="text-gray-400 italic">"CHEF EGG Premium - Sealed with Luxury Quality"</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Menu;
