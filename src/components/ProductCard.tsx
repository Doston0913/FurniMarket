import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, CheckCircle2, XCircle } from 'lucide-react';
import { Product } from '../data/products';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleFavorite, isFavorite } = useAppContext();
  const favorite = isFavorite(product.id);

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group relative flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        
        {/* Favorite Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md shadow-sm transition-all duration-300 ${
            favorite 
              ? 'bg-red-50 text-red-500 hover:bg-red-100' 
              : 'bg-white/80 text-gray-400 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
        </button>

        {/* Stock Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 rounded-md bg-white/90 backdrop-blur-sm shadow-sm text-xs font-medium">
          {product.inStock ? (
            <><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> <span className="text-emerald-700">В наличии</span></>
          ) : (
            <><XCircle className="w-3.5 h-3.5 text-red-500" /> <span className="text-red-700">Нет в наличии</span></>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Rating & Category */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium text-gray-700">{product.rating}</span>
          </div>
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        {/* Title */}
        <Link to={`/product/${product.id}`} className="block group-hover:text-blue-600 transition-colors">
          <h3 className="font-medium text-gray-900 line-clamp-2 leading-snug mb-2">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto pt-4 flex items-end justify-between gap-2">
          {/* Price */}
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              {product.price.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          {/* Add to Cart */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              if (product.inStock) addToCart(product);
            }}
            disabled={!product.inStock}
            className={`p-3 rounded-xl flex items-center justify-center transition-all duration-300 ${
              product.inStock 
                ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 active:scale-95' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
