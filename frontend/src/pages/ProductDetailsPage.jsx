import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../api/api';
import { useCart } from '../context/CartContext';
import { Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProduct(id);
        setProduct(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div></div>;
  if (!product) return <div className="text-center py-20">Product not found.</div>;

  const originalPrice = (product.price * 1.2).toFixed(2);
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Image */}
          <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 p-8 rounded-lg relative">
             <img src={product.imageUrl || 'https://via.placeholder.com/600?text=No+Image'} alt={product.name} className="max-h-[500px] object-contain mix-blend-multiply" />
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 flex flex-col">
            <Link to={`/catalog?category=${product.category}`} className="text-sm text-amazon-orange hover:underline mb-2">{product.category}</Link>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            <div className="flex items-center text-sm text-amazon-orange mb-4 border-b pb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
              <span className="text-blue-600 hover:text-amazon-orange ml-2 cursor-pointer">428 ratings</span>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-3xl font-medium text-gray-900">${product.price}</span>
                <span className="text-lg text-gray-500 line-through">${originalPrice}</span>
              </div>
              {discount > 0 && <span className="text-sm font-bold text-red-600">Save {discount}%</span>}
              <p className="text-sm text-gray-500 mt-1">Inclusive of all taxes</p>
            </div>

            {/* Info icons */}
            <div className="grid grid-cols-3 gap-2 border-y py-4 mb-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-gray-100 p-2 rounded-full mb-2"><RotateCcw className="w-6 h-6 text-amazon-orange" /></div>
                <span className="text-xs text-blue-600">10 days Replacement</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-gray-100 p-2 rounded-full mb-2"><Truck className="w-6 h-6 text-amazon-orange" /></div>
                <span className="text-xs text-blue-600">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-gray-100 p-2 rounded-full mb-2"><ShieldCheck className="w-6 h-6 text-amazon-orange" /></div>
                <span className="text-xs text-blue-600">1 Year Warranty</span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold mb-2">About this item</h3>
              <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{product.description}</p>
            </div>

            {/* Actions */}
            <div className="mt-auto border p-4 rounded-lg bg-gray-50">
              <h3 className="text-lg font-medium text-green-700 mb-4">
                {product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}
              </h3>
              
              <div className="flex items-center gap-4 mb-4">
                <label className="text-sm font-medium">Quantity:</label>
                <select 
                  className="border border-gray-300 rounded p-1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  disabled={product.stockQuantity === 0}
                >
                  {[...Array(Math.min(10, product.stockQuantity || 1))].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
              </div>

              <button 
                onClick={() => addToCart(product.id, quantity)}
                disabled={product.stockQuantity === 0}
                className={`w-full py-3 rounded-full font-bold transition-colors shadow-sm ${
                  product.stockQuantity === 0 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-amazon-yellow hover:bg-yellow-500 text-black'
                }`}
              >
                {product.stockQuantity === 0 ? 'Currently Unavailable' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
