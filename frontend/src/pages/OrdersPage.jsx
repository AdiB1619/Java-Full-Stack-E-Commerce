import React, { useEffect, useState } from 'react';
import { getMyOrders, cancelOrder } from '../api/api';
import OrderTrackingPipeline from '../components/OrderTrackingPipeline';
import { Link } from 'react-router-dom';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await getMyOrders({ page: 0, size: 50 }); // fetch 50 for simplicity
      setOrders(res.data.data.content);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      setActionLoading(orderId);
      await cancelOrder(orderId);
      await fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel order');
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Your Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-lg shadow-sm border border-gray-200">
          <p className="text-lg text-gray-600 mb-4">You have not placed any orders yet.</p>
          <Link to="/catalog" className="btn-primary inline-block">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-100 p-4 border-b border-gray-200 flex flex-wrap justify-between gap-4 text-sm">
                <div className="flex gap-8">
                  <div>
                    <div className="text-gray-500 uppercase">Order Placed</div>
                    <div className="font-medium text-gray-900">Recently</div>
                  </div>
                  <div>
                    <div className="text-gray-500 uppercase">Total</div>
                    <div className="font-medium text-gray-900">${order.totalAmount.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 uppercase">Ship To</div>
                    <div className="font-medium text-blue-600 hover:text-amazon-orange hover:underline cursor-pointer">
                      {order.userName}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gray-500 uppercase">Order # {order.id}</div>
                  <div className="font-medium text-blue-600 hover:text-amazon-orange hover:underline cursor-pointer">
                    View order details
                  </div>
                </div>
              </div>

              {/* Order Body */}
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2">
                  {order.status === 'DELIVERED' ? 'Delivered' : order.status === 'CANCELLED' ? 'Cancelled' : 'Arriving soon'}
                </h3>
                
                <OrderTrackingPipeline currentStatus={order.status} />

                <div className="mt-6 flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    {order.orderItems.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-20 bg-gray-50 rounded border flex items-center justify-center shrink-0">
                          <img src={`https://via.placeholder.com/80?text=Item`} alt={item.productName} className="max-h-full" />
                        </div>
                        <div>
                          <Link to={`/product/${item.productId}`} className="font-medium text-blue-600 hover:text-amazon-orange hover:underline block line-clamp-2">
                            {item.productName}
                          </Link>
                          <div className="text-sm text-gray-500 mt-1">Qty: {item.quantity}</div>
                          <div className="text-sm font-bold mt-1">${item.priceSnapshot.toFixed(2)}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="w-full md:w-64 flex flex-col gap-2 shrink-0">
                    <button className="w-full py-1.5 px-3 border border-gray-300 rounded shadow-sm hover:bg-gray-50 text-sm font-medium transition-colors">
                      Track package
                    </button>
                    {order.status === 'PLACED' && (
                      <button 
                        onClick={() => handleCancel(order.id)}
                        disabled={actionLoading === order.id}
                        className="w-full py-1.5 px-3 border border-gray-300 rounded shadow-sm hover:bg-gray-50 text-sm font-medium text-red-600 transition-colors disabled:opacity-50"
                      >
                        {actionLoading === order.id ? 'Cancelling...' : 'Cancel Order'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
