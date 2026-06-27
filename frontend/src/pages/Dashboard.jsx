import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { User, ClipboardList, MapPin, Award, Trash2, Calendar, Phone, Mail } from 'lucide-react';

const Dashboard = () => {
  const { user, removeAddress, addAddress, refreshProfile } = useAuth();
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Address form states
  const [street, setStreet] = useState('');
  const [city] = useState('Bilimora');
  const [state] = useState('Gujarat');
  const [zip] = useState('396321');
  const [showAddressForm, setShowAddressForm] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const ordRes = await axios.get('/api/orders/myorders');
      setOrders(ordRes.data || []);

      const resRes = await axios.get('/api/reservations/myreservations');
      setReservations(resRes.data || []);
    } catch (err) {
      console.error('Error fetching dashboard records:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
    refreshProfile();
  }, []);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!street.trim()) return;

    const res = await addAddress({ street, city, state, zip });
    if (res.success) {
      setStreet('');
      setShowAddressForm(false);
      await refreshProfile();
    }
  };

  const handleRemoveAddress = async (id) => {
    if (window.confirm('Delete this address?')) {
      const res = await removeAddress(id);
      if (res.success) {
        await refreshProfile();
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-obsidian flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-dark-obsidian min-h-screen py-12 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner Greeting & Loyalty Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Welcome User */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 md:col-span-2 flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-yellow-400 text-black flex items-center justify-center text-2xl font-extrabold shadow-[0_0_20px_rgba(250,204,21,0.2)] select-none">
              🥚
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white font-display">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Manage your egg orders, table reservations, and loyalty credits from here.
              </p>
            </div>
          </div>

          {/* Loyalty Points Credit Card */}
          <div className="bg-gradient-to-tr from-yellow-400 to-yellow-600 p-6 rounded-3xl text-black flex flex-col justify-between shadow-xl relative overflow-hidden shadow-yellow-500/10 h-44">
            {/* Decors */}
            <div className="absolute right-[-20px] top-[-20px] w-28 h-28 bg-white/10 rounded-full"></div>
            
            <div className="flex justify-between items-start">
              <Award className="w-8 h-8 opacity-80" />
              <span className="text-[10px] tracking-widest font-extrabold uppercase bg-black/10 px-2 py-0.5 rounded">
                Loyalty Credit
              </span>
            </div>

            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider opacity-60">Reward Points Balance</p>
              <p className="text-3xl font-extrabold font-display leading-none mt-1">
                {user?.points || 0} <span className="text-xs font-semibold">pts</span>
              </p>
            </div>

            <p className="text-[9px] font-semibold opacity-60">
              5% points earned on every ordering bill. Settle at checkout!
            </p>
          </div>

        </div>

        {/* Workspace Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left panel (Addresses & Profile) */}
          <div className="space-y-6">
            
            {/* Contact details */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-4 text-xs">
              <h3 className="text-white font-bold uppercase tracking-wider text-xs border-b border-white/5 pb-2">
                Profile Details
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span className="text-gray-300 font-bold">{user?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span className="text-gray-400">{user?.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span className="text-gray-400">{user?.phone || 'No phone registered'}</span>
                </div>
              </div>
            </div>

            {/* Address setup */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-4">
              <h3 className="text-white font-bold uppercase tracking-wider text-xs border-b border-white/5 pb-2">
                Address Directory
              </h3>

              {user?.addresses && user.addresses.length > 0 ? (
                <div className="space-y-3">
                  {user.addresses.map((addr) => (
                    <div
                      key={addr._id}
                      className="p-3 bg-white/5 border border-white/5 rounded-xl text-xs flex justify-between items-start gap-2"
                    >
                      <div className="text-gray-400 leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-yellow-400 inline mr-1 -mt-0.5" />
                        {addr.street}, Bilimora
                      </div>
                      <button
                        onClick={() => handleRemoveAddress(addr._id)}
                        className="text-gray-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-xs italic">No addresses saved yet.</p>
              )}

              {showAddressForm ? (
                <form onSubmit={handleAddAddress} className="space-y-3 pt-3 border-t border-white/5">
                  <input
                    type="text"
                    placeholder="Enter street name, landmark"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:border-yellow-400 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-yellow-400 hover:bg-yellow-500 text-black text-[11px] font-bold px-4 py-2 rounded-lg"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="text-gray-400 text-[11px] font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="text-yellow-400 text-xs font-bold focus:outline-none block pt-2"
                >
                  + Add New Address
                </button>
              )}
            </div>

          </div>

          {/* Right panel (Order logs & Bookings) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Orders list */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5">
              <h3 className="text-white font-bold uppercase tracking-wider text-xs border-b border-white/5 pb-2 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-yellow-400" /> Order History
              </h3>

              {orders.length === 0 ? (
                <p className="text-gray-500 text-xs italic py-4">You have not placed any orders yet.</p>
              ) : (
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                  {orders.map((ord) => (
                    <div
                      key={ord._id}
                      className="p-4 bg-white/5 border border-white/5 rounded-2xl flex justify-between items-center gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <p className="text-white font-bold font-display">
                          Order #{ord._id.substring(ord._id.length - 8).toUpperCase()}
                        </p>
                        <p className="text-gray-500">
                          {new Date(ord.createdAt).toLocaleDateString()} &bull; {ord.orderType}
                        </p>
                      </div>

                      <div className="text-right space-y-1">
                        <p className="text-yellow-400 font-extrabold font-display">₹{ord.totalPrice}</p>
                        <Link
                          to={`/order-tracking/${ord._id}`}
                          className="inline-block text-[10px] uppercase font-bold text-yellow-400 hover:underline"
                        >
                          {ord.status} &bull; Track Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bookings list */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5">
              <h3 className="text-white font-bold uppercase tracking-wider text-xs border-b border-white/5 pb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-yellow-400" /> Table Reservations
              </h3>

              {reservations.length === 0 ? (
                <p className="text-gray-500 text-xs italic py-4">No table reservations scheduled.</p>
              ) : (
                <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
                  {reservations.map((resv) => (
                    <div
                      key={resv._id}
                      className="p-4 bg-white/5 border border-white/5 rounded-2xl flex justify-between items-center gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <p className="text-white font-bold font-display">
                          {resv.date} &bull; {resv.time}
                        </p>
                        <p className="text-gray-500">
                          Guests: {resv.guests} Persons {resv.tableNumber ? `| Table: ${resv.tableNumber}` : ''}
                        </p>
                      </div>

                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                          resv.status === 'Confirmed'
                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                            : resv.status === 'Cancelled'
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                        }`}
                      >
                        {resv.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
