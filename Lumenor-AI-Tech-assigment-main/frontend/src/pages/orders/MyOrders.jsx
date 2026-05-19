import React from 'react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { orderAPI } from '../../services/api';
import { 
  ClipboardList, 
  ChevronRight, 
  Calendar, 
  TrendingUp, 
  CheckCircle,
  Truck,
  AlertCircle
} from 'lucide-react';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await orderAPI.getMyOrders();
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching orders');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle size={14} className="text-green-600" />;
      case 'shipped':
        return <Truck size={14} className="text-blue-600" />;
      default:
        return <AlertCircle size={14} className="text-yellow-600" />;
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-50 text-green-700 border-green-100';
      case 'shipped':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-yellow-50 text-yellow-700 border-yellow-100';
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-8">
        <div className="h-8 w-48 skeleton-pulse rounded"></div>
        <div className="space-y-4">
          <div className="h-28 skeleton-pulse rounded-2xl"></div>
          <div className="h-28 skeleton-pulse rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-6">
        <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <ClipboardList size={32} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-800">No purchases found</h2>
          <p className="text-sm text-slate-400">You haven't checked out any orders yet. Visit our catalogue to shop premium items.</p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="btn-premium-primary py-3 w-full"
        >
          Browse All Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left space-y-10">
      
      {/* Title Header */}
      <div className="border-b border-slate-100 pb-6">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Order Histories</h1>
        <p className="text-sm text-slate-500 mt-1">Review tracking status, invoices, and purchase details.</p>
      </div>

      {/* Orders List Rows */}
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="card-premium border border-slate-100/80 bg-white">
            
            {/* Header Meta of Order Card */}
            <div className="bg-slate-50/60 px-6 py-4 flex flex-wrap justify-between items-center gap-4 border-b border-slate-100">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Order ID</span>
                  <span className="font-extrabold text-slate-800 text-sm">#{order.id}</span>
                </div>
                
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Date Placed</span>
                  <span className="font-semibold text-slate-700 text-xs flex items-center gap-1">
                    <Calendar size={12} className="text-slate-400" />
                    <span>{new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </span>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Total Amount</span>
                  <span className="font-black text-blue-600 text-sm">₹{order.total_amount.toLocaleString()}</span>
                </div>
              </div>

              {/* Tag and Button */}
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1 select-none ${getStatusStyles(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span>{order.status}</span>
                </span>
                
                <Link 
                  to={`/my-orders/${order.id}`}
                  className="btn-premium-secondary py-1.5 px-3.5 text-xs shadow-none flex items-center gap-1"
                >
                  <span>Manage Details</span>
                  <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Thumbnail previews */}
            <div className="p-6 text-left flex items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                {order.items?.map((item) => (
                  <div key={item.id} className="relative group/thumb select-none">
                    <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-2" title={`${item.name} x ${item.quantity}`}>
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-[8px] text-slate-400">Item</div>
                      )}
                    </div>
                    {/* floating quantity indicator */}
                    <span className="absolute -top-1.5 -right-1.5 bg-slate-900 text-white font-bold rounded-full w-4.5 h-4.5 text-[9px] flex items-center justify-center border border-white">
                      {item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="hidden sm:block text-right text-xs text-slate-400 font-semibold max-w-xs">
                {order.items?.length || 1} product{(order.items?.length || 1) > 1 ? 's' : ''} packed in this transaction.
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
