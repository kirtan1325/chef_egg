import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ChefHat, Clock, Check, Play, AlertTriangle, RefreshCw, Flame } from 'lucide-react';

const KitchenDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(Date.now());
  const [newOrderAlert, setNewOrderAlert] = useState(false);

  const fetchActiveKitchenOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders');
      // Filter for orders that require cooking: Confirmed (Accepted but not cooking) or Preparing (Currently cooking)
      const activeKitchen = data.filter(o => ['Confirmed', 'Preparing'].includes(o.status));
      
      // If new orders arrived, trigger a visual flash alert
      if (orders.length > 0 && activeKitchen.length > orders.length) {
        setNewOrderAlert(true);
        setTimeout(() => setNewOrderAlert(false), 5000);
      }

      setOrders(activeKitchen);
    } catch (err) {
      console.error('Error fetching kitchen orders:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchActiveKitchenOrders();

    // Poll orders every 10 seconds
    const pollInterval = setInterval(() => {
      fetchActiveKitchenOrders();
    }, 10000);

    // Tick countdown timers every 1 second
    const tickInterval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => {
      clearInterval(pollInterval);
      clearInterval(tickInterval);
    };
  }, [orders.length]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      await fetchActiveKitchenOrders();
    } catch (err) {
      alert('Error updating cooking ticket');
    }
  };

  // Helper: Calculate countdown metrics
  const getTimerMetrics = (createdAtStr, maxPrepMinutes = 15) => {
    const createdTime = new Date(createdAtStr).getTime();
    const totalDurationMs = maxPrepMinutes * 60 * 1000;
    const dueTime = createdTime + totalDurationMs;
    const remainingMs = dueTime - now;

    const remainingSecs = Math.max(0, Math.floor(remainingMs / 1000));
    const mins = Math.floor(remainingSecs / 60);
    const secs = remainingSecs % 60;

    const progressPercent = Math.min(100, Math.round(((now - createdTime) / totalDurationMs) * 100));

    return {
      timeStr: `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`,
      isOverdue: remainingMs <= 0,
      progressPercent
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-obsidian flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-dark-obsidian min-h-screen py-10 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner Alert for new orders */}
        {newOrderAlert && (
          <div className="bg-yellow-400 text-black font-extrabold text-sm py-4 px-6 rounded-2xl flex items-center justify-between shadow-lg shadow-yellow-400/20 animate-pulse">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 fill-black" />
              <span>KITCHEN ALERT: New gourmet order ticket received!</span>
            </div>
            <button onClick={() => setNewOrderAlert(false)} className="font-bold text-xs uppercase underline">Dismiss</button>
          </div>
        )}

        {/* Dashboard Title Toolbar */}
        <div className="flex justify-between items-center border-b border-white/5 pb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-yellow-400/10 flex items-center justify-center text-yellow-400 border border-yellow-500/20">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white font-display">Kitchen Display System (KDS)</h1>
              <p className="text-gray-500 text-xs mt-0.5">Active cooking queue &bull; Bilimora chefs station</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-yellow-400 font-bold">
              Queue: {orders.length} Tickets
            </span>
            <button
              onClick={() => {
                setLoading(true);
                fetchActiveKitchenOrders();
              }}
              className="flex items-center gap-1.5 bg-white/5 border border-white/10 hover:border-yellow-400/30 text-gray-300 text-xs px-4 py-2.5 rounded-xl font-bold transition-all focus:outline-none"
            >
              <RefreshCw className="w-4 h-4" /> Refresh Screen
            </button>
          </div>
        </div>

        {/* KDS Grid Layout */}
        {orders.length === 0 ? (
          <div className="text-center py-24 glass-panel rounded-3xl border border-white/5">
            <span className="text-6xl block mb-4">💤</span>
            <h2 className="text-lg font-bold text-white mb-1">Kitchen Queue Clear</h2>
            <p className="text-gray-500 text-xs">All active order cards have been prepared and served.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((ord) => {
              const { timeStr, isOverdue, progressPercent } = getTimerMetrics(ord.createdAt, 15);

              return (
                <div
                  key={ord._id}
                  className={`glass-panel rounded-2xl flex flex-col justify-between border-t-4 transition-all shadow-xl h-[420px] ${
                    ord.status === 'Preparing'
                      ? 'border-t-yellow-400 shadow-yellow-400/5'
                      : 'border-t-gray-500'
                  }`}
                >
                  {/* Header info */}
                  <div className="p-5 border-b border-white/5">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 leading-none">
                          Ticket ID
                        </span>
                        <h3 className="text-white font-bold font-display text-sm mt-0.5">
                          #{ord._id.substring(ord._id.length - 8).toUpperCase()}
                        </h3>
                      </div>
                      
                      <div className="text-right">
                        <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-extrabold uppercase ${
                          ord.orderType === 'Dine-In'
                            ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                            : ord.orderType === 'Takeaway'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-green-500/10 text-green-400 border border-green-500/20'
                        }`}>
                          {ord.orderType} {ord.orderType === 'Dine-In' ? `(${ord.tableNumber})` : ''}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar / Countdown Timer */}
                    <div className="mt-4 flex items-center justify-between text-xs font-semibold gap-4">
                      <div className="flex-1 bg-white/5 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-1000 ${
                            isOverdue ? 'bg-red-500' : ord.status === 'Preparing' ? 'bg-yellow-400' : 'bg-gray-500'
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                      <span className={`font-mono text-xs flex items-center gap-1 font-bold ${
                        isOverdue ? 'text-red-500 animate-pulse' : 'text-gray-400'
                      }`}>
                        <Clock className="w-3.5 h-3.5" />
                        {isOverdue ? 'LATE' : timeStr}
                      </span>
                    </div>
                  </div>

                  {/* Body items list */}
                  <div className="p-5 overflow-y-auto flex-grow space-y-4">
                    <h4 className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Dishes to Cook</h4>
                    <ul className="space-y-3">
                      {ord.orderItems.map((item, idx) => (
                        <li key={idx} className="flex justify-between items-start text-xs border-b border-white/2 pb-2">
                          <div>
                            <p className="text-white font-extrabold font-display">
                              {item.name} <span className="text-yellow-400 font-extrabold ml-1">x{item.qty}</span>
                            </p>
                            {/* Prep instruction placeholder */}
                            <p className="text-[10px] text-gray-500 italic mt-0.5">
                              Pairing: Toast buns / Spice Level check
                            </p>
                          </div>
                          <span className="text-[10px] text-gray-500 font-bold block pt-0.5">
                            Ready Check
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Action buttons */}
                  <div className="p-5 border-t border-white/5 bg-white/2">
                    {ord.status === 'Confirmed' ? (
                      <button
                        onClick={() => handleUpdateStatus(ord._id, 'Preparing')}
                        className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs py-3 rounded-xl transition-all"
                      >
                        <Play className="w-4 h-4 fill-black" />
                        <span>Start Cooking</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpdateStatus(ord._id, ord.orderType === 'Delivery' ? 'Out for Delivery' : 'Delivered')}
                        className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-black font-extrabold text-xs py-3 rounded-xl transition-all shadow-[0_4px_15px_rgba(34,197,94,0.1)]"
                      >
                        <Check className="w-4 h-4" />
                        <span>Prepared & Serve</span>
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default KitchenDashboard;
