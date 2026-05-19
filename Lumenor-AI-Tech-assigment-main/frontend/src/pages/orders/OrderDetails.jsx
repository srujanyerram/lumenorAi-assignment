import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { orderAPI } from '../../services/api';
import { 
  ArrowLeft, 
  MapPin, 
  Package, 
  Calendar, 
  Check, 
  Clock, 
  Truck, 
  Home,
  ShieldCheck,
  LifeBuoy
} from 'lucide-react';

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    setIsLoading(true);
    try {
      const response = await orderAPI.getById(id);
      if (response.data.success) {
        setOrder(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching order details');
      navigate('/my-orders');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-8">
        <div className="h-6 w-32 skeleton-pulse rounded"></div>
        <div className="h-24 w-full skeleton-pulse rounded-2xl"></div>
        <div className="h-48 w-full skeleton-pulse rounded-2xl"></div>
      </div>
    );
  }

  if (!order) {
    return <div className="text-center py-20 text-slate-500 font-medium">Order records could not be found.</div>;
  }

  const statusSteps = ['pending', 'confirmed', 'shipped', 'delivered'];
  const currentStepIndex = statusSteps.indexOf(order.status);

  const getStepIcon = (step, index) => {
    if (index < currentStepIndex || order.status === 'delivered') {
      return <Check size={16} />;
    }
    switch (step) {
      case 'pending':
        return <Clock size={16} />;
      case 'confirmed':
        return <ShieldCheck size={16} />;
      case 'shipped':
        return <Truck size={16} />;
      default:
        return <Home size={16} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left space-y-8">
      
      {/* Back to Orders Row */}
      <Link 
        to="/my-orders"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to Orders List</span>
      </Link>

      {/* Header Info Banner */}
      <div className="card-premium p-6 sm:p-8 bg-slate-900 text-white relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[50%] -right-[10%] w-80 h-80 rounded-full bg-blue-500/10 blur-[80px]"></div>
        </div>
        
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
          <div className="space-y-1">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">Order Reference</span>
            <h2 className="text-xl sm:text-2xl font-black">#{order.id}</h2>
          </div>
          
          <div className="space-y-1">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">Placed Date</span>
            <p className="text-sm font-semibold flex items-center gap-1.5 text-slate-200">
              <Calendar size={14} className="text-slate-400" />
              <span>{new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </p>
          </div>

          <div className="space-y-1 sm:text-right">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">Billing Value</span>
            <p className="text-2xl font-black text-blue-400">₹{order.total_amount.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Apple-style Order Status Timeline */}
      <div className="card-premium p-6 sm:p-8 space-y-6">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <Package size={18} className="text-blue-600" />
          <span>Delivery Timeline</span>
        </h3>
        
        <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-4 pt-4">
          
          {/* Connecting line behind icons (Desktop Only) */}
          <div className="hidden sm:block absolute left-4 right-4 top-[18px] h-1 bg-slate-100 -z-10 rounded">
            <div 
              className="bg-blue-600 h-full rounded transition-all duration-500"
              style={{ width: `${(Math.max(0, currentStepIndex) / (statusSteps.length - 1)) * 100}%` }}
            ></div>
          </div>

          {statusSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            
            return (
              <div 
                key={step}
                className="flex sm:flex-col items-center gap-4 sm:gap-2 flex-1 w-full"
              >
                {/* Visual Icon Pill */}
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all flex-shrink-0 ${
                    isCompleted 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/10' 
                      : 'bg-white border-slate-200 text-slate-400'
                  } ${isCurrent ? 'ring-4 ring-blue-600/15 animate-pulse' : ''}`}
                >
                  {getStepIcon(step, index)}
                </div>
                
                <div className="text-left sm:text-center space-y-0.5">
                  <p className={`text-xs font-extrabold uppercase tracking-wider capitalize ${
                    isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}>
                    {step}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {isCurrent ? 'Active Status' : isCompleted ? 'Completed' : 'Upcoming'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid: Delivery details & Line Items */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Items Breakdown */}
        <div className="lg:col-span-8 space-y-6">
          <div className="card-premium p-6 space-y-6">
            <h3 className="font-bold text-slate-900 text-base">Packed Commodities</h3>
            
            <div className="space-y-4">
              {order.items?.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-slate-100 last:border-b-0 last:pb-0 items-center">
                  
                  {/* Thumbnail Image */}
                  <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-2 flex-shrink-0 select-none">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="text-slate-400 text-[8px]">No Image</div>
                    )}
                  </div>
                  
                  {/* Metadata */}
                  <div className="flex-grow text-left space-y-0.5">
                    <h4 className="font-bold text-slate-950 text-sm leading-snug line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-slate-400 font-medium">Quantity packed: {item.quantity}</p>
                    <p className="text-xs font-semibold text-slate-400 sm:hidden">₹{item.price.toLocaleString()} each</p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="font-black text-slate-900 text-sm">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold hidden sm:block">
                      ₹{item.price.toLocaleString()} each
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Courier Summary Receipt */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Shipping Address Panel */}
          <div className="card-premium p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <MapPin size={16} className="text-slate-400" />
              <span>Courier Destination</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal whitespace-pre-wrap">
              {order.shipping_address}
            </p>
          </div>

          {/* Pricing Breakdown Panel */}
          <div className="card-premium p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">Billing Invoice</h3>
            
            <div className="space-y-2.5 text-xs font-medium text-slate-500">
              <div className="flex justify-between">
                <span>Commodities subtotal:</span>
                <span className="text-slate-800 font-bold">₹{order.total_amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping charge:</span>
                <span className="text-green-600 font-extrabold">Free</span>
              </div>
              <div className="flex justify-between font-extrabold text-sm border-t border-slate-100 pt-3 mt-2 text-slate-950">
                <span>Grand Total Paid:</span>
                <span className="text-base font-black text-slate-900">₹{order.total_amount.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button 
                onClick={() => toast.info('Billing statement is downloading... (Mock)')}
                className="w-full btn-premium-secondary py-2 text-xs"
              >
                Download Statement
              </button>
              
              <Link 
                to="/support"
                className="w-full btn-premium py-2 text-xs border border-transparent hover:bg-slate-50 text-slate-500 font-semibold flex items-center justify-center gap-1"
                onClick={(e) => { e.preventDefault(); toast.info('Opening help desk... (Mock)'); }}
              >
                <LifeBuoy size={12} />
                <span>Contact Help Center</span>
              </Link>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
