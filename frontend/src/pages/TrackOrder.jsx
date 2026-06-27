import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, Clock, MapPin, ClipboardList, ChefHat, Truck, CheckCircle } from 'lucide-react';

const TrackOrder = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrderDetails = async () => {
    try {
      const { data } = await axios.get(`/api/orders/${id}`);
      setOrder(data);
    } catch (err) {
      console.error('Error fetching order for tracking:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrderDetails();
    
    // Poll order status every 10 seconds
    const interval = setInterval(() => {
      fetchOrderDetails();
    }, 10000);

    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-obsidian flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[70vh] bg-dark-obsidian flex flex-col items-center justify-center text-center px-4">
        <span className="text-5xl block mb-4">⚠️</span>
        <h2 className="text-xl font-bold text-white mb-2">Order Not Found</h2>
        <p className="text-gray-400 text-xs mb-6">We could not fetch tracking details for this order ID.</p>
        <Link to="/" className="text-yellow-400 text-xs font-bold underline">Go to Home</Link>
      </div>
    );
  }

  const steps = [
    { label: 'Pending', desc: 'Order received', icon: ClipboardList },
    { label: 'Confirmed', desc: 'Accepted by kitchen', icon: CheckCircle2 },
    { label: 'Preparing', desc: 'Cooking special eggs', icon: ChefHat },
    { label: 'Out for Delivery', desc: 'Dispatched in Bilimora', icon: Truck },
    { label: 'Delivered', desc: 'Enjoy your meal!', icon: CheckCircle }
  ];

  // Adjust steps based on order type (Dine-in / Takeaway don't have Out for Delivery)
  const isDelivery = order.orderType === 'Delivery';
  const activeSteps = isDelivery 
    ? steps 
    : steps.filter(s => s.label !== 'Out for Delivery');

  // Find index of current status
  const currentStatusIndex = activeSteps.findIndex(s => s.label === order.status);

  return (
    <div className="bg-dark-obsidian min-h-screen py-12 text-gray-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-yellow-400 font-bold">
            Real-time Tracker
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display">
            Tracking Order #{order._id.substring(order._id.length - 8).toUpperCase()}
          </h1>
          <p className="text-gray-500 text-xs mt-1">
            Status updates automatically. Settle down while we prep!
          </p>
        </div>

        {/* Status Tracker Visual */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 space-y-8 mb-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-2">
            {activeSteps.map((step, idx) => {
              const StepIcon = step.icon;
              const isCompleted = idx <= currentStatusIndex;
              const isCurrent = idx === currentStatusIndex;

              return (
                <div key={idx} className="flex-1 flex flex-col items-center text-center relative w-full">
                  {/* Line between steps */}
                  {idx < activeSteps.length - 1 && (
                    <div className="hidden sm:block absolute top-5 left-1/2 w-full h-[2px] bg-white/5 z-0">
                      <div
                        className="h-full bg-yellow-400 transition-all duration-500"
                        style={{ width: idx < currentStatusIndex ? '100%' : '0%' }}
                      ></div>
                    </div>
                  )}

                  {/* Step bubble */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center z-10 border transition-all ${
                      isCompleted
                        ? 'bg-yellow-400 text-black border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                        : 'bg-neutral-900 text-gray-600 border-white/10'
                    } ${isCurrent ? 'scale-115 animate-pulse' : ''}`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </div>

                  {/* Text descriptions */}
                  <div className="mt-3">
                    <p className={`text-xs font-bold ${isCompleted ? 'text-white' : 'text-gray-600'}`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Order Details & Summary card */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Order Details */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/5 pb-2">
              Delivery Information
            </h3>
            <div className="space-y-2.5 text-xs text-gray-400">
              <div>
                <span className="text-gray-500 block">Customer Profile</span>
                <span className="text-white font-bold">{order.user.name}</span>
                <span className="block">{order.user.phone}</span>
              </div>

              {order.orderType === 'Delivery' ? (
                <div>
                  <span className="text-gray-500 block">Shipping Location</span>
                  <span className="text-white">
                    {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zip}
                  </span>
                  {/* Google Maps pin for delivery address */}
                  {(order.status === 'Out for Delivery' || order.status === 'Delivered') && (
                    <div className="mt-3 rounded-2xl overflow-hidden border border-white/10 h-36">
                      <iframe
                        title="Delivery Location"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(
                          `${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zip}, India`
                        )}&output=embed&zoom=15`}
                      />
                    </div>
                  )}
                </div>
              ) : order.orderType === 'Dine-In' ? (
                <div>
                  <span className="text-gray-500 block">Dine-in Preference</span>
                  <span className="text-yellow-400 font-bold">Table Assigned: {order.tableNumber}</span>
                </div>
              ) : (
                <div>
                  <span className="text-gray-500 block">Takeaway Preference</span>
                  <span className="text-white">Collect order at kitchen counter</span>
                </div>
              )}

              <div>
                <span className="text-gray-500 block">Payment Details</span>
                <span className="text-white font-bold">{order.paymentMethod}</span>
                <span className={`block font-bold ${order.paymentStatus === 'Completed' ? 'text-green-400' : 'text-yellow-400'}`}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Items Summary list */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/5 pb-2">
              Item Details
            </h3>
            <div className="space-y-2 text-xs text-gray-400 max-h-48 overflow-y-auto">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-0.5">
                  <span>
                    {item.name} <strong className="text-yellow-400 ml-1">x{item.qty}</strong>
                  </span>
                  <span className="text-white font-bold font-display">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/5 pt-3 flex justify-between items-center">
              <span className="text-white font-bold text-xs uppercase">Total Paid</span>
              <span className="text-yellow-400 font-extrabold text-lg font-display">
                ₹{order.totalPrice}
              </span>
            </div>
          </div>

        </div>

        {/* Google Maps — Restaurant Location */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5 mt-6 space-y-3">
          <h3 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-yellow-400" /> CHEF EGG Restaurant Location
          </h3>
          <p className="text-gray-500 text-xs">Bilimora, Gujarat 396321 · Near your trusted neighborhood</p>
          <div className="rounded-2xl overflow-hidden border border-white/10 h-52">
            <iframe
              title="Chef Egg Restaurant Location"
              src="https://maps.google.com/maps?q=CHEF+EGG+Bilimora+Gujarat&output=embed&zoom=16"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>
          <a
            href="https://www.google.com/maps/place/CHEF+EGG/@20.767328,72.9664066,814m"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-yellow-400 text-xs font-bold hover:text-yellow-300 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" /> Open in Google Maps →
          </a>
        </div>

        <div className="text-center mt-8 space-y-3">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600/80 hover:bg-green-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Contact Restaurant on WhatsApp
          </a>
          <div>
            <Link
              to="/dashboard"
              className="text-xs text-gray-500 hover:text-yellow-400 transition-colors font-bold"
            >
              Go to Customer Dashboard
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrackOrder;
