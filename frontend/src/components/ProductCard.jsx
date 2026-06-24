import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  // Mock rating since backend doesn't have it
  const rating = (Math.random() * 2 + 3).toFixed(1); 
  const reviewsCount = Math.floor(Math.random() * 500) + 50;
  
  // Calculate mock discount price for UI flair
  const originalPrice = (product.price * 1.2).toFixed(2);
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full overflow-hidden relative group">
      {/* Image container */}
      <Link to={`/product/${product.id}`} className="block relative pt-[100%] bg-gray-50 overflow-hidden">
        <img 
          src={product.imageUrl || 'https://via.placeholder.com/400?text=No+Image'} 
          alt={product.name} 
          className="absolute inset-0 w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </span>
        )}
      </Link>
      
      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="hover:text-amazon-orange mb-1">
          <h3 className="text-gray-900 font-medium line-clamp-2 text-sm md:text-base" title={product.name}>
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center text-sm text-amazon-orange mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-current' : 'text-gray-300'}`} />
          ))}
          <span className="text-blue-600 hover:text-amazon-orange ml-2 text-xs md:text-sm cursor-pointer">{reviewsCount}</span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
            <span className="text-sm text-gray-500 line-through">M.R.P: ${originalPrice}</span>
          </div>
          
          <button 
            onClick={() => addToCart(product.id, 1)}
            disabled={product.stockQuantity === 0}
            className={`w-full py-2 px-4 rounded-full font-medium transition-colors text-sm ${
              product.stockQuantity === 0 
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                : 'bg-amazon-yellow hover:bg-yellow-500 text-black'
            }`}
          >
            {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
