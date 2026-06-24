import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, updateQuantity, removeItem, loading } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading && !cart?.items?.length) {
    return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div></div>;
  }

  const items = cart?.items || [];
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Cart Items List */}
        <div className="flex-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h1 className="text-2xl md:text-3xl font-bold border-b pb-4 mb-4">Shopping Cart</h1>
          
          {items.length === 0 ? (
            <div className="py-8 text-center">
              <h2 className="text-xl font-bold mb-4">Your Theranix Cart is empty.</h2>
              <Link to="/catalog" className="text-blue-600 hover:text-amazon-orange hover:underline">Continue shopping</Link>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map(item => (
                <div key={item.id} className="flex flex-col sm:flex-row gap-4 border-b pb-6">
                  <div className="w-32 h-32 shrink-0 bg-gray-50 p-2 rounded border">
                    <img src={item.productImageUrl || 'https://via.placeholder.com/150'} alt={item.productName} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <Link to={`/product/${item.productId}`} className="text-lg font-medium hover:text-amazon-orange line-clamp-2">
                        {item.productName}
                      </Link>
                      <span className="font-bold text-lg">${item.productPrice.toFixed(2)}</span>
                    </div>
                    
                    <div className="text-sm text-green-600 my-1">In Stock</div>
                    <div className="text-xs text-gray-500 mb-4">Eligible for FREE Shipping</div>
                    
                    <div className="mt-auto flex items-center gap-4">
                      <div className="flex items-center border border-gray-300 rounded shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                        >-</button>
                        <span className="px-4 font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.productId, item.quantity + 1)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
                        >+</button>
                      </div>
                      
                      <div className="w-px h-4 bg-gray-300"></div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-blue-600 hover:text-amazon-orange hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="text-right pt-2">
                <span className="text-lg">Subtotal ({totalItems} items): </span>
                <span className="text-xl font-bold">${cart.totalAmount?.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Checkout Sidebar */}
        {items.length > 0 && (
          <aside className="w-full lg:w-80 shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-24">
              <div className="flex items-center gap-2 text-green-600 text-sm mb-4">
                <div className="bg-green-600 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">✓</div>
                Part of your order qualifies for FREE Delivery.
              </div>
              
              <div className="mb-6">
                <span className="text-lg">Subtotal ({totalItems} items): </span>
                <span className="text-xl font-bold block">${cart.totalAmount?.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full bg-amazon-yellow hover:bg-yellow-500 text-black py-2 rounded-full font-medium transition-colors shadow-sm"
              >
                Proceed to Checkout
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default CartPage;
