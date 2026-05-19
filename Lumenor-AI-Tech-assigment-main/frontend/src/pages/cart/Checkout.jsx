import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { cartAPI, orderAPI } from '../../services/api';
import { useCart } from '../../hooks/useContext';
import { 
  CreditCard, 
  Truck, 
  ShoppingBag, 
  ShieldCheck, 
  MapPin, 
  ArrowRight,
  ChevronRight,
  Phone,
  User,
  Hash
} from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { fetchCart } = useCart();
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Real detailed address state
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    pinCode: '',
    state: '',
    city: '',
    streetAddress: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('cod');

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await cartAPI.get();
      if (response.data.success) {
        setCartItems(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching cart');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    const { fullName, phone, pinCode, state, city, streetAddress } = formData;
    if (!fullName || !phone || !pinCode || !state || !city || !streetAddress) {
      toast.error('Please fill in all shipping details');
      return;
    }

    setIsLoading(true);

    const fullShippingAddress = `${fullName}\nPhone: ${phone}\n${streetAddress}\n${city}, ${state} - ${pinCode}`;

    try {
      const response = await orderAPI.create({
        shipping_address: fullShippingAddress,
        payment_method: paymentMethod,
      });

      if (response.data.success) {
        toast.success('Order placed successfully!');
        if (fetchCart) fetchCart();
        navigate(`/my-orders/${response.data.orderId}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error placing order');
    } finally {
      setIsLoading(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCharge = subtotal > 15000 ? 0 : 499;
  const total = subtotal + shippingCharge;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left space-y-10">
      
      {/* Step-by-Step Progress tracker at the top */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Checkout</h1>
          <p className="text-sm text-slate-500">Provide shipping details and select payment structure.</p>
        </div>
        
        {/* Progress Tracker bar */}
        <div className="flex items-center gap-2 sm:gap-4 select-none">
          <span className="text-xs font-bold text-slate-400">Cart</span>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">Shipping & Payment</span>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="text-xs font-bold text-slate-400">Confirmation</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Col: Detailed Forms */}
        <div className="lg:col-span-8">
          <form onSubmit={handlePlaceOrder} className="space-y-8">
            
            {/* Delivery address form panel */}
            <div className="card-premium p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><MapPin size={18} /></div>
                <h2 className="text-lg font-bold text-slate-900">Shipping Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 text-left col-span-1 sm:col-span-2">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Recipient Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="input-premium pl-10 py-2.5 text-sm"
                      required
                    />
                    <User className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Contact Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="input-premium pl-10 py-2.5 text-sm"
                      required
                    />
                    <Phone className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Pin Code / ZIP</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="pinCode"
                      placeholder="400001"
                      value={formData.pinCode}
                      onChange={handleInputChange}
                      className="input-premium pl-10 py-2.5 text-sm"
                      required
                    />
                    <Hash className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Metropolis"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="input-premium py-2.5 text-sm"
                    required
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">State / Region</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="Maharashtra"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="input-premium py-2.5 text-sm"
                    required
                  />
                </div>

                <div className="space-y-1 text-left col-span-1 sm:col-span-2">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Complete Street Address</label>
                  <textarea
                    name="streetAddress"
                    placeholder="Apartment, Suite, Unit, Building, Street..."
                    value={formData.streetAddress}
                    onChange={handleInputChange}
                    className="input-premium h-24 resize-none py-2.5 text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Shopify-style payment method panel */}
            <div className="card-premium p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><CreditCard size={18} /></div>
                <h2 className="text-lg font-bold text-slate-900">Payment Gateway Selection</h2>
              </div>

              <div className="space-y-4">
                
                {/* Cash on Delivery option block */}
                <div 
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all select-none ${
                    paymentMethod === 'cod' 
                      ? 'border-blue-600 bg-blue-50/20' 
                      : 'border-slate-100 bg-slate-50/40 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    id="cod"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="w-4 h-4 mt-1 border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="text-left space-y-0.5">
                    <span className="font-extrabold text-slate-900 text-sm">Cash on Delivery (COD)</span>
                    <p className="text-xs text-slate-500">Pay inside safe custody with cash or local card swipe when the package arrives.</p>
                  </div>
                </div>

                {/* Animated credit card Option Block */}
                <div 
                  onClick={() => setPaymentMethod('card')}
                  className={`flex flex-col gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'card' 
                      ? 'border-blue-600 bg-blue-50/10' 
                      : 'border-slate-100 bg-slate-50/40 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-4 select-none">
                    <input
                      type="radio"
                      id="card"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="w-4 h-4 mt-1 border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="text-left space-y-0.5 flex-grow">
                      <span className="font-extrabold text-slate-900 text-sm">Credit / Debit Card</span>
                      <p className="text-xs text-slate-500">Instant credit clearance with VISA, MasterCard, or Amex.</p>
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100/80 pt-4" onClick={(e) => e.stopPropagation()}>
                      <div className="space-y-1 text-left sm:col-span-3">
                        <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Card Number</label>
                        <input
                          type="text"
                          placeholder="4111 2222 3333 4444"
                          className="input-premium py-2 text-xs"
                          required
                        />
                      </div>
                      <div className="space-y-1 text-left sm:col-span-2">
                        <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="input-premium py-2 text-xs"
                          required
                        />
                      </div>
                      <div className="space-y-1 text-left">
                        <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">CVV</label>
                        <input
                          type="password"
                          placeholder="•••"
                          maxLength="3"
                          className="input-premium py-2 text-xs"
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Submission button */}
            <button
              type="submit"
              disabled={isLoading || cartItems.length === 0}
              className="w-full btn-premium-primary py-3.5 flex items-center justify-center gap-2 font-bold text-sm h-14"
            >
              <span>{isLoading ? 'Processing Safe Transactions...' : 'Confirm & Place Order'}</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Right Col: Order items thumbnail breakdown */}
        <div className="lg:col-span-4 space-y-6">
          <div className="card-premium p-6 space-y-6">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Cart Breakdown</h2>
            
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3.5 pb-3 border-b border-slate-50 last:border-b-0 last:pb-0 items-center">
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-2 flex-shrink-0">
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
                  <div className="flex-grow text-left space-y-0.5">
                    <h4 className="text-xs font-bold text-slate-950 line-clamp-1">{item.name}</h4>
                    <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-extrabold text-slate-800 flex-shrink-0">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs font-medium text-slate-500">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="text-slate-800 font-bold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Courier Charge:</span>
                <span className="text-slate-800 font-bold">
                  {shippingCharge === 0 ? 'Free' : `₹${shippingCharge}`}
                </span>
              </div>
              <div className="flex justify-between font-extrabold text-sm border-t border-slate-100 pt-3 mt-2 text-slate-950">
                <span>Grand Total:</span>
                <span className="text-base font-black text-slate-900">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-slate-400 font-semibold select-none border-t border-slate-100">
              <ShieldCheck size={14} className="text-green-500" />
              <span>Full SSL Encrypted Transaction</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
