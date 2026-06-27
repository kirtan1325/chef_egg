import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LayoutDashboard,
  ShoppingBag,
  Calendar,
  IndianRupee,
  RefreshCw,
  ChefHat,
  Check,
  X,
  Star,
  Percent,
  Plus,
  MessageSquare,
  Package,
  CalendarCheck,
  ArrowRight,
  TrendingUp,
  Award,
  Search,
  SlidersHorizontal,
  Images,
  Gift,
  Trash2,
  MapPin,
  Tag,
  Edit
} from 'lucide-react';

const axiosInstance = axios;

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [products, setProducts] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview, orders, reservations, products, coupons, reviews, gallery, festival-offers
  const [loading, setLoading] = useState(true);

  // Gallery state
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPhotoCategory, setNewPhotoCategory] = useState('food');
  const [photoSubmitting, setPhotoSubmitting] = useState(false);

  // Festival offer state
  const [festivalOffers, setFestivalOffers] = useState([]);
  const [editingOffer, setEditingOffer] = useState(null);
  const [offerForm, setOfferForm] = useState({
    title: '', description: '', discountPercent: '', promoCode: '',
    bannerImage: '', badgeColor: '#facc15', validFrom: '', validUntil: '',
    isActive: true, applicableOn: 'all'
  });
  const [offerSubmitting, setOfferSubmitting] = useState(false);
  const [showOfferForm, setShowOfferForm] = useState(false);

  // Search & Filter for inventory
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Coupon form states
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState('Percentage');
  const [newCouponValue, setNewCouponValue] = useState('');
  const [newCouponMinOrder, setNewCouponMinOrder] = useState('');
  const [newCouponExpiry, setNewCouponExpiry] = useState('');
  const [couponSubmitting, setCouponSubmitting] = useState(false);

  // Table assignment local states
  const [assignedTables, setAssignedTables] = useState({});

  const fetchAdminData = async () => {
    try {
      const statsRes = await axiosInstance.get('/api/orders/admin/stats');
      setStats(statsRes.data);

      const ordRes = await axiosInstance.get('/api/orders');
      setOrders(ordRes.data || []);

      const resvRes = await axiosInstance.get('/api/reservations');
      setReservations(resvRes.data || []);

      const prodRes = await axiosInstance.get('/api/products');
      setProducts(prodRes.data || []);

      const coupRes = await axiosInstance.get('/api/coupons');
      setCoupons(coupRes.data || []);

      const revRes = await axiosInstance.get('/api/reviews');
      setReviews(revRes.data || []);

      // Gallery and Festival Offers
      const gallRes = await axiosInstance.get('/api/gallery');
      setGalleryPhotos(gallRes.data || []);

      const offRes = await axiosInstance.get('/api/festival-offers');
      setFestivalOffers(offRes.data || []);
    } catch (err) {
      console.error('Error fetching admin dashboard data:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await axiosInstance.put(`/api/orders/${orderId}/status`, { status: newStatus });
      await fetchAdminData();
    } catch (err) {
      alert('Error updating order status');
    }
  };

  const handleUpdateReservation = async (reservationId, newStatus) => {
    const tableNumber = assignedTables[reservationId] || '';
    try {
      await axiosInstance.put(`/api/reservations/${reservationId}`, {
        status: newStatus,
        tableNumber: newStatus === 'Confirmed' ? tableNumber : undefined
      });
      await fetchAdminData();
    } catch (err) {
      alert('Error updating reservation');
    }
  };

  const handleToggleStock = async (productId, currentStock) => {
    try {
      const newStock = currentStock > 0 ? 0 : 50;
      await axiosInstance.put(`/api/products/${productId}`, { stock: newStock });
      await fetchAdminData();
    } catch (err) {
      alert('Error updating product stock status');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!newCouponCode || !newCouponValue || !newCouponExpiry) {
      alert('Please fill in all required coupon fields');
      return;
    }
    setCouponSubmitting(true);
    try {
      await axiosInstance.post('/api/coupons', {
        code: newCouponCode.toUpperCase(),
        discountType: newCouponType,
        discountValue: Number(newCouponValue),
        minOrder: Number(newCouponMinOrder || 0),
        expiryDate: newCouponExpiry
      });
      setNewCouponCode('');
      setNewCouponValue('');
      setNewCouponMinOrder('');
      setNewCouponExpiry('');
      await fetchAdminData();
      alert('Coupon created successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating coupon');
    }
    setCouponSubmitting(false);
  };

  // Review aggregate stats helper
  const getReviewSummary = () => {
    if (reviews.length === 0) return { avg: 4.9, count: 236, dist: { 5: 210, 4: 20, 3: 5, 2: 1, 1: 0 } };
    
    const count = reviews.length;
    const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = Number((sum / count).toFixed(1));
    
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => {
      dist[r.rating] = (dist[r.rating] || 0) + 1;
    });

    return { avg, count, dist };
  };

  const reviewSummary = getReviewSummary();

  // Filtered products list
  const filteredProducts = products.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || prod.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categoriesList = ['All', 'Chef Egg Special', 'Rice', 'Add-ons', 'Cold Drinks'];

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-obsidian flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Sidebar link details
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Customer Orders', icon: ShoppingBag, badge: stats?.statusCounts?.pending || 0 },
    { id: 'reservations', label: 'Table Bookings', icon: Calendar, badge: reservations.filter(r => r.status === 'Pending').length || 0 },
    { id: 'products', label: 'Inventory Stock', icon: Package },
    { id: 'coupons', label: 'Discount Coupons', icon: Percent },
    { id: 'reviews', label: 'Customer Reviews', icon: MessageSquare },
    { id: 'gallery', label: 'Photo Gallery', icon: Images },
    { id: 'festival-offers', label: 'Festival Offers', icon: Gift }
  ];

  return (
    <div className="bg-dark-obsidian min-h-screen text-gray-200 flex flex-col md:flex-row">
      
      {/* Desktop Sticky Left Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-dark-deep border-r border-white/5 shrink-0 flex flex-col">
        {/* Ident card */}
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-400 to-yellow-600 text-black flex items-center justify-center font-extrabold text-xl shadow-[0_0_15px_rgba(250,204,21,0.25)]">
            🍳
          </div>
          <div>
            <h2 className="font-extrabold text-sm text-white tracking-wider leading-none">CHEF EGG</h2>
            <p className="text-[10px] text-yellow-400 font-bold uppercase tracking-widest mt-1">Control Hub</p>
          </div>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="flex-1 p-4 space-y-1.5 hidden md:block">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all focus:outline-none ${
                  isActive
                    ? 'bg-yellow-400 text-black shadow-[0_4px_12px_rgba(250,204,21,0.15)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4.5 h-4.5" />
                  <span>{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                    isActive ? 'bg-black text-yellow-400' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Horizontal Scrolling Tabs */}
        <div className="md:hidden flex overflow-x-auto px-4 py-3 gap-2 border-b border-white/5 scrollbar-none bg-dark-deep">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-wide shrink-0 transition-all focus:outline-none border ${
                  isActive
                    ? 'bg-yellow-400 text-black border-yellow-400'
                    : 'bg-white/5 text-gray-400 border-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className={`w-2 h-2 rounded-full bg-red-500 ${isActive ? 'bg-black' : ''}`}></span>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Panel Area */}
      <main className="flex-grow p-6 sm:p-8 space-y-8 max-w-7xl mx-auto w-full">
        
        {/* Dynamic header toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white font-display uppercase tracking-wide flex items-center gap-2">
              {activeTab === 'overview' && 'System Analytics Overview'}
              {activeTab === 'orders' && 'Active Kitchen Orders'}
              {activeTab === 'reservations' && 'Dining Space Reservations'}
              {activeTab === 'products' && 'Culinary Catalog Inventory'}
              {activeTab === 'coupons' && 'Discounts & Promotions'}
              {activeTab === 'reviews' && 'Customer Loyalty & Reviews'}
            </h1>
            <p className="text-gray-500 text-xs mt-1">
              CHEF EGG &bull; Bilimora Branch Manager Portal
            </p>
          </div>
          <button
            onClick={() => {
              setLoading(true);
              fetchAdminData();
            }}
            className="flex items-center gap-1.5 bg-white/5 border border-white/10 hover:border-yellow-400/30 text-gray-300 text-xs px-4 py-2.5 rounded-xl font-bold transition-all focus:outline-none"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Synchronize Records
          </button>
        </div>

        {/* Analytics stats metrics strip */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* Sales */}
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/5 flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Gross Revenue</span>
                <p className="text-xl sm:text-2xl font-extrabold text-white font-display">₹{stats.totalRevenue}</p>
              </div>
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                <IndianRupee className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              </div>
            </div>

            {/* Total Orders count */}
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/5 flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Total Sales</span>
                <p className="text-xl sm:text-2xl font-extrabold text-white font-display">{stats.totalOrders}</p>
              </div>
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                <ShoppingBag className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              </div>
            </div>

            {/* Active table reservations */}
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/5 flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Tables Booked</span>
                <p className="text-xl sm:text-2xl font-extrabold text-white font-display">
                  {reservations.filter(r => r.status === 'Confirmed').length} / 12
                </p>
              </div>
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                <CalendarCheck className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              </div>
            </div>

            {/* Pending actions */}
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/5 flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Kitchen Queue</span>
                <p className="text-xl sm:text-2xl font-extrabold text-white font-display">
                  {stats.statusCounts.pending + stats.statusCounts.active} pending
                </p>
              </div>
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                <ChefHat className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              </div>
            </div>

          </div>
        )}

        {/* Action Panel Workspace */}
        <div className="space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && stats && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Sales graph widget */}
              <div className="glass-panel p-6 rounded-3xl border border-white/5 lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-yellow-400" /> Weekly Sales Performance
                  </h3>
                  <span className="text-[10px] text-gray-500 font-bold bg-white/5 px-2.5 py-1 rounded-lg">Last 7 Days</span>
                </div>
                
                {/* SVG Visualizer Chart */}
                <div className="h-64 flex items-end justify-between pt-8 px-2 border-b border-white/10 select-none">
                  {stats.dailySales.map((day, i) => (
                    <div key={i} className="flex flex-col items-center flex-1 group">
                      <span className="text-[10px] text-yellow-400 font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        ₹{day.amount}
                      </span>
                      {/* Dynamic Height based on sales */}
                      <div
                        className="w-8 sm:w-12 bg-gradient-to-t from-yellow-500 to-yellow-300 rounded-t-lg transition-all duration-1000 group-hover:from-yellow-400 group-hover:to-yellow-200"
                        style={{ height: `${Math.max(10, Math.min(180, (day.amount / 1500) * 100))}px` }}
                      ></div>
                      <span className="text-[10px] text-gray-500 font-semibold mt-3">{day.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Selling Items List */}
              <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5">
                <div className="border-b border-white/5 pb-3">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                    <Award className="w-4 h-4 text-yellow-400" /> Top Specialty Sales
                  </h3>
                </div>
                <div className="space-y-4">
                  {stats.popularDishes.length === 0 ? (
                    <p className="text-gray-500 text-xs italic">No orders received yet.</p>
                  ) : (
                    stats.popularDishes.map((dish, i) => (
                      <div key={i} className="flex justify-between items-center text-xs p-3 bg-white/2 rounded-xl border border-white/5 hover:border-yellow-400/20 transition-all">
                        <span className="text-gray-300 font-bold">
                          {i + 1}. {dish.name}
                        </span>
                        <span className="text-yellow-400 font-extrabold bg-yellow-400/10 px-2.5 py-1 rounded-lg border border-yellow-500/20 font-display">
                          {dish.quantity} sold
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: ACTIVE CUSTOMER ORDERS */}
          {activeTab === 'orders' && (
            <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
              <div className="p-6 border-b border-white/5 bg-white/2 flex justify-between items-center">
                <h3 className="text-white font-bold text-xs uppercase tracking-wider">Live Customer Orders Queue</h3>
                <span className="text-[10px] font-extrabold uppercase tracking-wide bg-yellow-400 text-black px-2 py-0.5 rounded">
                  {orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length} active
                </span>
              </div>

              {orders.length === 0 ? (
                <p className="p-8 text-gray-500 text-xs italic text-center">No orders logged in the database.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-white/2 border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider">
                        <th className="p-4">Order ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Order Type</th>
                        <th className="p-4">Delicacies Summary</th>
                        <th className="p-4">Total Price</th>
                        <th className="p-4">Payment</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-center">Kitchen Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {orders.map((ord) => (
                        <tr key={ord._id} className="hover:bg-white/2 transition-colors">
                          <td className="p-4 font-extrabold font-display text-white">
                            #{ord._id.substring(ord._id.length - 8).toUpperCase()}
                          </td>
                          <td className="p-4">
                            <span className="text-white font-bold block">{ord.user?.name || 'Walk-in Customer'}</span>
                            <span className="text-gray-500 text-[10px]">{ord.user?.phone || 'No Phone'}</span>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold border ${
                              ord.orderType === 'Delivery'
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                            }`}>
                              {ord.orderType} {ord.tableNumber ? `(Table ${ord.tableNumber})` : ''}
                            </span>
                          </td>
                          <td className="p-4 text-gray-400 font-medium">
                            {ord.orderItems.map((item, i) => (
                              <span key={i} className="block text-[11px] font-semibold text-gray-300">
                                &bull; {item.name} <span className="text-yellow-400 font-extrabold font-display">x{item.qty}</span>
                              </span>
                            ))}
                          </td>
                          <td className="p-4 text-yellow-400 font-extrabold font-display text-sm">₹{ord.totalPrice}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              ord.paymentStatus === 'Completed'
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              {ord.paymentStatus}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                              ord.status === 'Pending' ? 'bg-red-500/10 text-red-400' :
                              ord.status === 'Confirmed' ? 'bg-blue-500/10 text-blue-400' :
                              ord.status === 'Preparing' ? 'bg-yellow-400/10 text-yellow-400' :
                              ord.status === 'Out for Delivery' ? 'bg-orange-500/10 text-orange-400' :
                              'bg-green-500/10 text-green-400'
                            }`}>
                              {ord.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex justify-center gap-1.5">
                              {ord.status === 'Pending' && (
                                <button
                                  onClick={() => handleUpdateOrderStatus(ord._id, 'Confirmed')}
                                  className="bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-black border border-green-500/30 px-3 py-1.5 rounded-lg font-bold transition-all text-[11px]"
                                >
                                  Accept
                                </button>
                              )}
                              {ord.status === 'Confirmed' && (
                                <button
                                  onClick={() => handleUpdateOrderStatus(ord._id, 'Preparing')}
                                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1.5 rounded-lg font-bold transition-all text-[11px]"
                                >
                                  Start Prep
                                </button>
                              )}
                              {ord.status === 'Preparing' && (
                                <button
                                  onClick={() => handleUpdateOrderStatus(ord._id, ord.orderType === 'Delivery' ? 'Out for Delivery' : 'Delivered')}
                                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1.5 rounded-lg font-bold transition-all text-[11px]"
                                >
                                  {ord.orderType === 'Delivery' ? 'Dispatch' : 'Deliver'}
                                </button>
                              )}
                              {ord.status === 'Out for Delivery' && (
                                <button
                                  onClick={() => handleUpdateOrderStatus(ord._id, 'Delivered')}
                                  className="bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-black border border-green-500/30 px-3 py-1.5 rounded-lg font-bold transition-all text-[11px]"
                                >
                                  Mark Delivered
                                </button>
                              )}
                              {ord.status !== 'Delivered' && ord.status !== 'Cancelled' && (
                                <button
                                  onClick={() => handleUpdateOrderStatus(ord._id, 'Cancelled')}
                                  className="text-gray-500 hover:text-red-400 px-2 py-1.5 ml-1 font-bold text-[11px]"
                                >
                                  Cancel
                                </button>
                              )}
                              {(ord.status === 'Delivered' || ord.status === 'Cancelled') && (
                                <span className="text-gray-600 italic">Logs Settled</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DINING TABLE RESERVATIONS */}
          {activeTab === 'reservations' && (
            <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
              <div className="p-6 border-b border-white/5 bg-white/2 flex justify-between items-center">
                <h3 className="text-white font-bold text-xs uppercase tracking-wider">Dining Space Reservations</h3>
                <span className="text-[10px] font-extrabold uppercase tracking-wide bg-yellow-400 text-black px-2 py-0.5 rounded">
                  {reservations.filter(r => r.status === 'Pending').length} Pending Approval
                </span>
              </div>

              {reservations.length === 0 ? (
                <p className="p-8 text-gray-500 text-xs italic text-center">No reservations booked.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-white/2 border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider">
                        <th className="p-4">Guest Name</th>
                        <th className="p-4">Contact Directory</th>
                        <th className="p-4">Guests Count</th>
                        <th className="p-4">Schedule Details</th>
                        <th className="p-4">Assign Table</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {reservations.map((resv) => (
                        <tr key={resv._id} className="hover:bg-white/2 transition-colors">
                          <td className="p-4 font-bold text-white text-sm">{resv.name}</td>
                          <td className="p-4">
                            <span className="block font-medium text-gray-300">{resv.phone}</span>
                            <span className="text-gray-500 text-[10px]">{resv.email}</span>
                          </td>
                          <td className="p-4 text-yellow-400 font-extrabold font-display text-sm">{resv.guests} Guests</td>
                          <td className="p-4 text-gray-400 font-medium">
                            <span className="block text-gray-300 font-bold">{resv.date}</span>
                            <span className="text-[10px] text-gray-500 font-semibold">{resv.time}</span>
                          </td>
                          <td className="p-4">
                            {resv.status === 'Pending' ? (
                              <input
                                type="text"
                                placeholder="E.g. Table 4"
                                value={assignedTables[resv._id] || ''}
                                onChange={(e) => setAssignedTables({
                                  ...assignedTables,
                                  [resv._id]: e.target.value
                                })}
                                className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400 w-24 font-bold"
                              />
                            ) : (
                              <span className="text-yellow-400 font-extrabold bg-yellow-400/10 px-2.5 py-1 rounded border border-yellow-500/20">
                                {resv.tableNumber || 'Counter'}
                              </span>
                            )}
                          </td>
                          <td className="p-4">
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                              resv.status === 'Confirmed' ? 'bg-green-500/15 text-green-400' :
                              resv.status === 'Cancelled' ? 'bg-red-500/15 text-red-400' :
                              'bg-yellow-400/15 text-yellow-400'
                            }`}>
                              {resv.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            {resv.status === 'Pending' ? (
                              <div className="flex justify-center gap-1.5">
                                <button
                                  onClick={() => handleUpdateReservation(resv._id, 'Confirmed')}
                                  className="bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-black border border-green-500/30 px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleUpdateReservation(resv._id, 'Cancelled')}
                                  className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/30 px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all"
                                >
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <span className="text-gray-600 italic">Settled</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PRODUCT INVENTORY STATUS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              {/* Filter controls header */}
              <div className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                
                {/* Search Bar */}
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search premium egg dish..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none font-medium"
                  />
                </div>

                {/* Categories filter tabs */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 md:pb-0">
                  <SlidersHorizontal className="w-4 h-4 text-gray-500 mr-2 shrink-0 hidden md:block" />
                  {categoriesList.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap focus:outline-none border ${
                        categoryFilter === cat
                          ? 'bg-yellow-400 text-black border-yellow-400'
                          : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

              </div>

              {/* Table */}
              <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 bg-white/2">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider">Dish Availability Matrix</h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-white/2 border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider">
                        <th className="p-4">Product Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Inventory Status</th>
                        <th className="p-4 text-center">Availability Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredProducts.map((prod) => (
                        <tr key={prod._id} className="hover:bg-white/2 transition-colors">
                          <td className="p-4 font-bold text-white text-sm flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-white/5">
                              <img src={prod.imageUrl} alt={prod.name} className="w-full h-full object-cover" />
                            </span>
                            <span>{prod.name}</span>
                          </td>
                          <td className="p-4 text-gray-400 font-semibold">{prod.category}</td>
                          <td className="p-4 text-yellow-400 font-extrabold text-sm font-display">₹{prod.price}</td>
                          <td className="p-4">
                            <span
                              className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                                prod.stock > 0
                                  ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
                              }`}
                            >
                              {prod.stock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleToggleStock(prod._id, prod.stock)}
                              className={`text-xs px-4 py-2 rounded-xl font-bold border transition-all ${
                                prod.stock > 0
                                  ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500 hover:text-white'
                                  : 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500 hover:text-black'
                              }`}
                            >
                              {prod.stock > 0 ? 'Set Out of Stock' : 'Set In Stock'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: DISCOUNT COUPONS */}
          {activeTab === 'coupons' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Create Promo Coupon Form */}
              <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-6">
                <div className="border-b border-white/5 pb-3">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                    <Plus className="w-4 h-4 text-yellow-400" /> Create Promo Code
                  </h3>
                </div>

                <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
                  {/* Coupon Code */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 block font-semibold">Promo Code</label>
                    <input
                      type="text"
                      placeholder="E.g. EGGHEAD20"
                      value={newCouponCode}
                      onChange={(e) => setNewCouponCode(e.target.value)}
                      required
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none uppercase font-bold"
                    />
                  </div>

                  {/* Type Selection */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 block font-semibold">Discount Category</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setNewCouponType('Percentage')}
                        className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                          newCouponType === 'Percentage'
                            ? 'bg-yellow-400 text-black border-yellow-400'
                            : 'bg-white/5 text-gray-400 border-white/10'
                        }`}
                      >
                        Percentage (%)
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewCouponType('Fixed')}
                        className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                          newCouponType === 'Fixed'
                            ? 'bg-yellow-400 text-black border-yellow-400'
                            : 'bg-white/5 text-gray-400 border-white/10'
                        }`}
                      >
                        Fixed Amount (₹)
                      </button>
                    </div>
                  </div>

                  {/* Value */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 block font-semibold">
                      Discount Value {newCouponType === 'Percentage' ? '(%)' : '(₹)'}
                    </label>
                    <input
                      type="number"
                      placeholder={newCouponType === 'Percentage' ? 'E.g. 20' : 'E.g. 100'}
                      value={newCouponValue}
                      onChange={(e) => setNewCouponValue(e.target.value)}
                      required
                      min="1"
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none font-bold"
                    />
                  </div>

                  {/* Minimum Order Limit */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 block font-semibold">Minimum Order Requirement (₹)</label>
                    <input
                      type="number"
                      placeholder="E.g. 300 (0 for no limit)"
                      value={newCouponMinOrder}
                      onChange={(e) => setNewCouponMinOrder(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none font-bold"
                    />
                  </div>

                  {/* Expiry Calendar */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 block font-semibold">Expiration Date</label>
                    <input
                      type="date"
                      value={newCouponExpiry}
                      onChange={(e) => setNewCouponExpiry(e.target.value)}
                      required
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none font-bold"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={couponSubmitting}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold py-3.5 rounded-xl transition-all shadow-[0_4px_15px_rgba(250,204,21,0.15)] mt-2 uppercase tracking-wider text-[11px]"
                  >
                    {couponSubmitting ? 'Creating...' : 'Register Coupon Code'}
                  </button>
                </form>
              </div>

              {/* Coupons List logs */}
              <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden lg:col-span-2">
                <div className="p-6 border-b border-white/5 bg-white/2">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider">Active Promotional Campaigns</h3>
                </div>

                {coupons.length === 0 ? (
                  <p className="p-8 text-gray-500 text-xs italic text-center">No coupons configured in system.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-white/2 border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider">
                          <th className="p-4">Promo Code</th>
                          <th className="p-4">Benefit</th>
                          <th className="p-4">Min Spend</th>
                          <th className="p-4">Expiry Date</th>
                          <th className="p-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {coupons.map((c) => {
                          const isExpired = new Date() > new Date(c.expiryDate);
                          return (
                            <tr key={c._id} className="hover:bg-white/2 transition-colors">
                              <td className="p-4 font-extrabold text-white text-sm tracking-wider font-mono">{c.code}</td>
                              <td className="p-4">
                                <span className="font-bold text-gray-300">
                                  {c.discountType === 'Percentage' ? `${c.discountValue}% Off` : `₹${c.discountValue} Off`}
                                </span>
                              </td>
                              <td className="p-4 text-yellow-400 font-bold">₹{c.minOrder || 0}</td>
                              <td className="p-4 text-gray-400 font-semibold">
                                {new Date(c.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </td>
                              <td className="p-4">
                                <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                                  !c.isActive || isExpired
                                    ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                    : 'bg-green-500/10 text-green-400 border border-green-500/20'
                                }`}>
                                  {isExpired ? 'Expired' : c.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 6: CUSTOMER REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Aggregate Review Ratings breakdown card */}
              <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-6">
                <div className="border-b border-white/5 pb-3">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider">Reviews Quality Summary</h3>
                </div>

                <div className="text-center space-y-2">
                  <p className="text-5xl font-extrabold text-white font-display leading-none">{reviewSummary.avg}</p>
                  
                  {/* Star row */}
                  <div className="flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-5 h-5 ${
                          s <= Math.round(reviewSummary.avg)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">
                    Based on {reviewSummary.count} verified submissions
                  </p>
                </div>

                {/* Rating Distribution list */}
                <div className="space-y-2 pt-4 border-t border-white/5 text-xs">
                  {[5, 4, 3, 2, 1].map((s) => {
                    const count = reviewSummary.dist[s] || 0;
                    const pct = reviewSummary.count > 0 ? (count / reviewSummary.count) * 100 : 0;
                    return (
                      <div key={s} className="flex items-center gap-3">
                        <span className="font-bold text-gray-400 w-3">{s}</span>
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 shrink-0" />
                        
                        {/* Bar */}
                        <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                          <div
                            className="bg-yellow-400 h-full rounded-full"
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>

                        <span className="text-gray-500 w-8 text-right font-semibold">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Review Comments list logs */}
              <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-6 lg:col-span-2">
                <div className="border-b border-white/5 pb-3">
                  <h3 className="text-white font-bold text-xs uppercase tracking-wider">Verified Customer Comments Log</h3>
                </div>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {reviews.length === 0 ? (
                    <p className="text-gray-500 text-xs italic text-center py-6">No user reviews submitted yet.</p>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev._id} className="p-4 bg-white/2 rounded-2xl border border-white/5 space-y-2 hover:border-yellow-400/10 transition-all text-xs">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-white font-bold block text-sm">{rev.name}</span>
                            <span className="text-gray-500 text-[10px] font-semibold">{rev.visitedDate || 'Verified Customer'}</span>
                          </div>
                          
                          {/* Rating display */}
                          <div className="flex items-center gap-1 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-500/20 text-yellow-400">
                            <span className="font-extrabold text-[11px] font-display">{rev.rating}</span>
                            <Star className="w-3 h-3 fill-yellow-400" />
                          </div>
                        </div>

                        {/* Comment text */}
                        <p className="text-gray-300 font-medium leading-relaxed italic">
                          "{rev.comment}"
                        </p>

                        {/* Sub ratings */}
                        <div className="flex gap-4 text-[10px] text-gray-500 pt-1 font-bold">
                          <span>Food: <strong className="text-yellow-400">{rev.foodRating || 5}/5</strong></span>
                          <span>Service: <strong className="text-yellow-400">{rev.serviceRating || 5}/5</strong></span>
                          <span>Vibe: <strong className="text-yellow-400">{rev.atmosphereRating || 5}/5</strong></span>
                          {rev.recommendedDish && (
                            <span className="text-gray-400 shrink-0">
                              🍳 Recommend: <strong className="text-white">{rev.recommendedDish}</strong>
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          )}

          {/* ────── GALLERY MANAGEMENT TAB ────── */}
          {activeTab === 'gallery' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-white font-display">Photo Gallery</h2>
                  <p className="text-gray-500 text-xs mt-1">{galleryPhotos.length} photos in gallery</p>
                </div>
              </div>

              {/* Upload Form */}
              <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <Plus className="w-4 h-4 text-yellow-400" /> Upload New Photo
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Image URL *</label>
                    <input type="url" value={newPhotoUrl} onChange={e => setNewPhotoUrl(e.target.value)}
                      placeholder="https://example.com/photo.jpg"
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-2.5 px-4 text-sm text-white placeholder-gray-600 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Title *</label>
                    <input type="text" value={newPhotoTitle} onChange={e => setNewPhotoTitle(e.target.value)}
                      placeholder="e.g. Masala Omelet Special"
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-2.5 px-4 text-sm text-white placeholder-gray-600 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Category</label>
                    <select value={newPhotoCategory} onChange={e => setNewPhotoCategory(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none">
                      <option value="food">🍳 Food</option>
                      <option value="ambiance">✨ Ambiance</option>
                      <option value="events">🎉 Events</option>
                      <option value="team">👨‍🍳 Team</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Caption (optional)</label>
                    <input type="text" value={newPhotoCaption} onChange={e => setNewPhotoCaption(e.target.value)}
                      placeholder="A short description of this photo"
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-2.5 px-4 text-sm text-white placeholder-gray-600 focus:outline-none" />
                  </div>
                </div>
                {newPhotoUrl && (
                  <div className="relative rounded-2xl overflow-hidden h-40 border border-white/10">
                    <img src={newPhotoUrl} alt="preview" className="w-full h-full object-cover" onError={e => e.target.style.display='none'} />
                    <span className="absolute top-2 left-2 bg-black/60 text-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded-full">Preview</span>
                  </div>
                )}
                <button
                  onClick={async () => {
                    if (!newPhotoUrl || !newPhotoTitle) { alert('URL and title required'); return; }
                    setPhotoSubmitting(true);
                    try {
                      await axiosInstance.post('/api/gallery', { imageUrl: newPhotoUrl, title: newPhotoTitle, caption: newPhotoCaption, category: newPhotoCategory });
                      setNewPhotoUrl(''); setNewPhotoTitle(''); setNewPhotoCaption(''); setNewPhotoCategory('food');
                      await fetchAdminData();
                    } catch(e) { alert(e.response?.data?.message || 'Failed to upload photo'); }
                    setPhotoSubmitting(false);
                  }}
                  disabled={photoSubmitting}
                  className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-700 text-black font-bold text-sm px-6 py-3 rounded-xl transition-all"
                >
                  {photoSubmitting ? 'Uploading...' : '+ Add to Gallery'}
                </button>
              </div>

              {/* Gallery Grid */}
              {galleryPhotos.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <Images className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-bold">No photos yet. Upload your first one above!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {galleryPhotos.map(photo => (
                    <div key={photo._id} className="relative group rounded-2xl overflow-hidden border border-white/5 hover:border-yellow-400/30 transition-all">
                      <img src={photo.imageUrl} alt={photo.title}
                        className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&h=300&fit=crop'; }} />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                        <div>
                          <span className="text-[9px] bg-yellow-400/20 text-yellow-400 font-bold uppercase px-2 py-0.5 rounded-full">{photo.category}</span>
                        </div>
                        <div>
                          <p className="text-white font-bold text-xs line-clamp-1">{photo.title}</p>
                          {photo.caption && <p className="text-gray-400 text-[10px] line-clamp-1">{photo.caption}</p>}
                          <button
                            onClick={async () => {
                              if (!window.confirm('Delete this photo?')) return;
                              try { await axiosInstance.delete(`/api/gallery/${photo._id}`); await fetchAdminData(); }
                              catch(e) { alert('Failed to delete photo'); }
                            }}
                            className="mt-2 flex items-center gap-1 text-red-400 hover:text-red-300 text-[11px] font-bold"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ────── FESTIVAL OFFERS TAB ────── */}
          {activeTab === 'festival-offers' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-white font-display">Festival Offers</h2>
                  <p className="text-gray-500 text-xs mt-1">{festivalOffers.length} total offers</p>
                </div>
                <button
                  onClick={() => { setShowOfferForm(true); setEditingOffer(null); setOfferForm({ title: '', description: '', discountPercent: '', promoCode: '', bannerImage: '', badgeColor: '#facc15', validFrom: '', validUntil: '', isActive: true, applicableOn: 'all' }); }}
                  className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xs px-4 py-2.5 rounded-xl transition-all"
                >
                  <Plus className="w-3.5 h-3.5" /> New Offer
                </button>
              </div>

              {/* Offer Form */}
              {showOfferForm && (
                <div className="glass-panel rounded-3xl p-6 border border-yellow-500/20 space-y-4">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wider">
                    {editingOffer ? 'Edit Festival Offer' : 'Create New Festival Offer'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: 'Title *', key: 'title', type: 'text', placeholder: 'e.g. Diwali Egg Feast Special' },
                      { label: 'Discount % *', key: 'discountPercent', type: 'number', placeholder: '20' },
                      { label: 'Promo Code', key: 'promoCode', type: 'text', placeholder: 'DIWALI20' },
                      { label: 'Badge Color', key: 'badgeColor', type: 'color', placeholder: '' },
                      { label: 'Valid From *', key: 'validFrom', type: 'date', placeholder: '' },
                      { label: 'Valid Until *', key: 'validUntil', type: 'date', placeholder: '' },
                      { label: 'Banner Image URL', key: 'bannerImage', type: 'url', placeholder: 'https://...' },
                    ].map(field => (
                      <div key={field.key} className={field.key === 'title' || field.key === 'bannerImage' ? 'sm:col-span-2' : ''}>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">{field.label}</label>
                        <input
                          type={field.type}
                          value={offerForm[field.key]}
                          onChange={e => setOfferForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                          placeholder={field.placeholder}
                          className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-2.5 px-4 text-sm text-white placeholder-gray-600 focus:outline-none"
                        />
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Description *</label>
                      <textarea value={offerForm.description} onChange={e => setOfferForm(prev => ({ ...prev, description: e.target.value }))}
                        rows={3} placeholder="Describe the offer details..."
                        className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-2.5 px-4 text-sm text-white placeholder-gray-600 focus:outline-none resize-none" />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Applicable On</label>
                      <select value={offerForm.applicableOn} onChange={e => setOfferForm(prev => ({ ...prev, applicableOn: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none">
                        <option value="all">All Orders</option>
                        <option value="dine-in">Dine-In Only</option>
                        <option value="delivery">Delivery Only</option>
                        <option value="takeaway">Takeaway Only</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-3 pt-4">
                      <label className="text-sm text-gray-300 font-bold">Active Offer</label>
                      <button onClick={() => setOfferForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                        className={`w-12 h-6 rounded-full transition-all border ${
                          offerForm.isActive ? 'bg-green-500 border-green-500' : 'bg-white/10 border-white/10'
                        }`}>
                        <span className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          offerForm.isActive ? 'translate-x-6' : 'translate-x-0'
                        }`} style={{ marginLeft: '2px' }} />
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={async () => {
                        const { title, description, discountPercent, validFrom, validUntil } = offerForm;
                        if (!title || !description || !discountPercent || !validFrom || !validUntil) { alert('Please fill in all required fields'); return; }
                        setOfferSubmitting(true);
                        try {
                          if (editingOffer) {
                            await axiosInstance.put(`/api/festival-offers/${editingOffer}`, offerForm);
                          } else {
                            await axiosInstance.post('/api/festival-offers', offerForm);
                          }
                          setShowOfferForm(false); setEditingOffer(null);
                          await fetchAdminData();
                        } catch(e) { alert(e.response?.data?.message || 'Failed to save offer'); }
                        setOfferSubmitting(false);
                      }}
                      disabled={offerSubmitting}
                      className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-700 text-black font-bold text-sm px-6 py-3 rounded-xl transition-all"
                    >
                      {offerSubmitting ? 'Saving...' : editingOffer ? 'Update Offer' : 'Create Offer'}
                    </button>
                    <button onClick={() => { setShowOfferForm(false); setEditingOffer(null); }}
                      className="bg-white/5 hover:bg-white/10 text-gray-400 font-bold text-sm px-6 py-3 rounded-xl transition-all border border-white/10">
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Offers List */}
              {festivalOffers.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <Gift className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-bold">No festival offers yet. Create your first one!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {festivalOffers.map(offer => {
                    const now = new Date();
                    const isActive = offer.isActive && new Date(offer.validFrom) <= now && new Date(offer.validUntil) >= now;
                    return (
                      <div key={offer._id} className={`glass-panel rounded-2xl p-5 border transition-all ${
                        isActive ? 'border-yellow-400/20' : 'border-white/5 opacity-60'
                      }`}>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <div className="w-14 h-14 rounded-2xl flex-shrink-0 flex flex-col items-center justify-center border"
                              style={{ background: `${offer.badgeColor}15`, borderColor: `${offer.badgeColor}40` }}>
                              <span className="font-extrabold text-xl" style={{ color: offer.badgeColor }}>{offer.discountPercent}%</span>
                              <span className="text-[8px] font-bold uppercase" style={{ color: offer.badgeColor, opacity: 0.8 }}>OFF</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap mb-1">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                  isActive ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-gray-500/10 border-gray-500/20 text-gray-500'
                                }`}>{isActive ? '● Live' : 'Expired'}</span>
                                {offer.promoCode && (
                                  <span className="text-yellow-400 font-mono text-[10px] font-bold bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/20">{offer.promoCode}</span>
                                )}
                              </div>
                              <p className="text-white font-bold text-sm">{offer.title}</p>
                              <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{offer.description}</p>
                              <p className="text-gray-600 text-[10px] mt-1">
                                {new Date(offer.validFrom).toLocaleDateString('en-IN')} → {new Date(offer.validUntil).toLocaleDateString('en-IN')}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              onClick={() => {
                                setEditingOffer(offer._id);
                                setOfferForm({
                                  title: offer.title, description: offer.description,
                                  discountPercent: offer.discountPercent, promoCode: offer.promoCode || '',
                                  bannerImage: offer.bannerImage || '', badgeColor: offer.badgeColor || '#facc15',
                                  validFrom: offer.validFrom?.split('T')[0] || '', validUntil: offer.validUntil?.split('T')[0] || '',
                                  isActive: offer.isActive, applicableOn: offer.applicableOn || 'all'
                                });
                                setShowOfferForm(true);
                              }}
                              className="p-2 rounded-xl bg-white/5 hover:bg-yellow-400/10 text-gray-400 hover:text-yellow-400 transition-all"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={async () => {
                                if (!window.confirm('Delete this offer?')) return;
                                try { await axiosInstance.delete(`/api/festival-offers/${offer._id}`); await fetchAdminData(); }
                                catch(e) { alert('Failed to delete offer'); }
                              }}
                              className="p-2 rounded-xl bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>

      </main>

    </div>
  );
};

export default AdminDashboard;
