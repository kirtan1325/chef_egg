import React from 'react';
import { useCart } from '../context/CartContext';
import { Clock, Flame, Award } from 'lucide-react';
import StarRating from './StarRating';

const MenuCard = ({ product, onViewDetails }) => {
  const { addToCart } = useCart();

  const getSpiceBadge = (level) => {
    if (level === 0) return null;
    return (
      <span className="flex items-center text-red-400 text-xs gap-0.5 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
        <Flame className="w-3 h-3 fill-red-400" />
        {level === 3 ? 'Extra Hot' : level === 2 ? 'Medium' : 'Mild'}
      </span>
    );
  };

  const getVegBadge = (type) => {
    const isVeg = type === 'Veg';
    const isEgg = type === 'Eggitarian';
    
    return (
      <span
        className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${
          isVeg
            ? 'bg-green-500/10 text-green-400 border-green-500/20'
            : isEgg
            ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
            : 'bg-red-500/10 text-red-400 border-red-500/20'
        }`}
      >
        {type}
      </span>
    );
  };

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full group relative">
      
      {/* Upper Ribbon / Recommended Badge */}
      {product.isChefRecommended && (
        <span className="absolute top-4 left-4 z-10 bg-yellow-400 text-black text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-yellow-400/20">
          <Award className="w-3 h-3" /> Chef Recommended
        </span>
      )}

      {/* Product Image */}
      <div 
        onClick={() => onViewDetails(product)}
        className="w-full h-48 bg-neutral-900 flex items-center justify-center cursor-pointer relative overflow-hidden"
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
            {product.category === 'Cold Drinks' ? '🥤' : product.category === 'Rice' ? '🍛' : product.category === 'Add-ons' ? '🫓' : '🍳'}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-obsidian to-transparent opacity-60"></div>
        <span className="absolute bottom-2 right-3 bg-black/60 text-white text-[11px] px-2 py-0.5 rounded backdrop-blur-sm z-10">
          {product.category}
        </span>
      </div>

      {/* Card Details */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Name and Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 
            onClick={() => onViewDetails(product)}
            className="text-white font-extrabold text-lg group-hover:text-yellow-400 transition-colors cursor-pointer font-display leading-tight"
          >
            {product.name}
          </h3>
          <span className="text-yellow-400 font-extrabold text-lg font-display">
            ₹{product.price}
          </span>
        </div>

        {/* Veg/Spice Badge Row */}
        <div className="flex gap-2 mb-3 items-center">
          {getVegBadge(product.vegNonVeg)}
          {getSpiceBadge(product.spiceLevel)}
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500 font-medium">
            ({product.numReviews})
          </span>
        </div>

        {/* Short Description */}
        <p className="text-gray-400 text-xs leading-relaxed mb-4 flex-grow line-clamp-2">
          {product.description}
        </p>

        {/* Quick Nutrition Metrics */}
        <div className="grid grid-cols-2 gap-2 bg-white/5 border border-white/5 rounded-xl p-2.5 mb-5 text-[11px]">
          <div className="text-center border-r border-white/5">
            <span className="text-gray-500 block">Calories</span>
            <span className="text-gray-300 font-bold font-display">{product.calories} kcal</span>
          </div>
          <div className="text-center">
            <span className="text-gray-500 block">Protein</span>
            <span className="text-gray-300 font-bold font-display">{product.protein}g</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 mt-auto">
          <div className="flex items-center text-gray-500 text-xs">
            <Clock className="w-3.5 h-3.5 mr-1" />
            <span>{product.preparationTime} mins</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs px-4 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-md shadow-yellow-400/10 hover:shadow-yellow-400/20"
          >
            Add to Order
          </button>
        </div>

      </div>

    </div>
  );
};

export default MenuCard;
