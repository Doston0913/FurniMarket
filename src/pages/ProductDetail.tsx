import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useAppContext } from '../context/AppContext';
import { ShoppingCart, Heart, Star, ArrowLeft, CheckCircle2, XCircle, Truck, ShieldCheck, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart, toggleFavorite, isFavorite } = useAppContext();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Товар не найден</h2>
          <Link to="/" className="text-blue-600 hover:underline">Вернуться на главную</Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(product.id);

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Назад в каталог
        </Link>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Image Gallery */}
            <div className="relative aspect-square lg:aspect-auto lg:h-[600px] bg-gray-50 p-8 flex items-center justify-center">
              <motion.img 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply"
              />
              <button 
                onClick={() => toggleFavorite(product.id)}
                className={`absolute top-6 right-6 p-4 rounded-full backdrop-blur-md shadow-sm transition-all duration-300 ${
                  favorite 
                    ? 'bg-red-50 text-red-500 hover:bg-red-100' 
                    : 'bg-white/80 text-gray-400 hover:bg-white hover:text-red-500'
                }`}
              >
                <Heart className={`w-7 h-7 ${favorite ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-12 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold">{product.rating}</span>
                </div>
                <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                  Артикул: {product.id.padStart(6, '0')}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mb-8">
                {product.inStock ? (
                  <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    В наличии на складе
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-red-600 bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium">
                    <XCircle className="w-4 h-4" />
                    Нет в наличии
                  </div>
                )}
              </div>

              <div className="mb-10">
                <span className="text-5xl font-bold text-gray-900 tracking-tight">
                  {product.price.toLocaleString('ru-RU')} ₽
                </span>
                <span className="text-gray-500 ml-2">/ шт.</span>
              </div>

              <button 
                onClick={() => {
                  if (product.inStock) addToCart(product);
                }}
                disabled={!product.inStock}
                className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold transition-all duration-300 mb-10 ${
                  product.inStock 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/20 active:scale-[0.98]' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-6 h-6" />
                {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
              </button>

              <div className="prose prose-blue max-w-none mb-10">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Описание товара</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-auto pt-8 border-t border-gray-100">
                <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl">
                  <Truck className="w-8 h-8 text-blue-600 mb-3" />
                  <span className="text-sm font-medium text-gray-900 mb-1">Быстрая доставка</span>
                  <span className="text-xs text-gray-500">По всей России</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl">
                  <ShieldCheck className="w-8 h-8 text-emerald-600 mb-3" />
                  <span className="text-sm font-medium text-gray-900 mb-1">Гарантия качества</span>
                  <span className="text-xs text-gray-500">1 год от производителя</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl">
                  <CreditCard className="w-8 h-8 text-purple-600 mb-3" />
                  <span className="text-sm font-medium text-gray-900 mb-1">Удобная оплата</span>
                  <span className="text-xs text-gray-500">Картой или при получении</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
