import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { checkout } from '../api/api';

const CheckoutPage = () => {
  const { cart, fetchCart, loading: cartLoading } = useCart();
  const navigate = useNavigate();
  
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const items = cart?.items || [];
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.trim()) {
      setError('Please enter a shipping address');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      await checkout({ shippingAddress: address });
      await fetchCart(); // refresh cart (it should be empty now)
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartLoading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div></div>;
  if (items.length === 0) return (
    <div className="max-w-3xl mx-auto py-20 text-center">
      <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
      <button onClick={() => navigate('/catalog')} className="btn-primary">Return to Catalog</button>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Main form */}
        <div className="flex-1">
          <form onSubmit={handlePlaceOrder} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-4">1. Shipping address</h2>
            
            {error && <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded text-sm">{error}</div>}
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
              <textarea 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-amazon-orange focus:border-transparent outline-none resize-none"
                rows="4"
                placeholder="123 Main St, Apt 4B, New York, NY 10001"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              ></textarea>
            </div>
            
            <div className="border-t pt-4">
              <h2 className="text-xl font-bold mb-4">2. Payment Method</h2>
              <div className="p-4 border border-gray-300 rounded bg-gray-50 flex items-center gap-3">
                 <input type="radio" checked readOnly className="w-4 h-4 text-amazon-orange" />
                 <span className="font-medium">Cash on Delivery (COD)</span>
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary sidebar */}
        <aside className="w-full md:w-80 shrink-0">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-24">
            <button 
              onClick={handlePlaceOrder}
              disabled={loading || !address.trim()}
              className="w-full bg-amazon-yellow hover:bg-yellow-500 text-black py-2 rounded-full font-medium transition-colors shadow-sm disabled:opacity-50 mb-4"
            >
              {loading ? 'Processing...' : 'Place your order'}
            </button>
            
            <p className="text-xs text-gray-500 mb-4 text-center">
              By placing your order, you agree to Theranix's privacy notice and conditions of use.
            </p>
            
            <h3 className="font-bold mb-3 border-b pb-2">Order Summary</h3>
            <div className="space-y-2 text-sm mb-4 border-b pb-4">
              <div className="flex justify-between">
                <span>Items ({totalItems}):</span>
                <span>${cart.totalAmount?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping & handling:</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between">
                <span>Total before tax:</span>
                <span>${cart.totalAmount?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated tax to be collected:</span>
                <span>$0.00</span>
              </div>
            </div>
            
            <div className="flex justify-between text-lg font-bold text-red-700">
              <span>Order total:</span>
              <span>${cart.totalAmount?.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
