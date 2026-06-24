import React from 'react';
import { Check } from 'lucide-react';

const statuses = ['PLACED', 'SHIPPED', 'DELIVERED'];

const OrderTrackingPipeline = ({ currentStatus }) => {
  if (currentStatus === 'CANCELLED') {
    return (
      <div className="bg-red-50 text-red-700 p-4 rounded-md border border-red-200 mt-4">
        This order has been cancelled.
      </div>
    );
  }

  const currentIndex = statuses.indexOf(currentStatus);

  return (
    <div className="py-6">
      <div className="flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 z-0"></div>
        
        {/* Active line */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-green-500 z-0 transition-all duration-500"
          style={{ width: `${(Math.max(0, currentIndex) / (statuses.length - 1)) * 100}%` }}
        ></div>

        {statuses.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isActive = index === currentIndex;

          return (
            <div key={status} className="relative z-10 flex flex-col items-center group">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300
                  ${isCompleted 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : 'bg-white border-gray-300 text-gray-300'}
                  ${isActive ? 'ring-4 ring-green-100' : ''}
                `}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <div className="w-2 h-2 rounded-full bg-gray-300"></div>}
              </div>
              <span className={`mt-2 text-xs font-semibold ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                {status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTrackingPipeline;
