import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calendar, ShoppingBag, Clock, ShieldCheck, Heart, Award, ArrowRight, Star, ChefHat, MapPin, Images, Gift, Zap } from 'lucide-react';
import StarRating from '../components/StarRating';
import heroDishMockup from '../assets/hero_dish_mockup.png';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeOffers, setActiveOffers] = useState([]);
  const [galleryPhotos, setGalleryPhotos] = useState([]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const recRes = await axios.get('/api/products/recommendations');
        setRecommendations(recRes.data.recommended || []);
        
        const revRes = await axios.get('/api/reviews');
        setReviews(revRes.data || []);

        // Fetch active festival offers
        const offersRes = await axios.get('/api/festival-offers/active');
        setActiveOffers(offersRes.data || []);

        // Fetch latest gallery photos (up to 6)
        const galleryRes = await axios.get('/api/gallery');
        setGalleryPhotos((galleryRes.data || []).slice(0, 6));
      } catch (err) {
        console.error('Error fetching home page data:', err);
      }
    };
    fetchHomeData();
  }, []);

  const categories = [
    { name: 'Chef Egg Special', icon: '🍳', count: 13, slug: 'Chef Egg Special' },
    { name: 'Rice & Biryani', icon: '🍛', count: 8, slug: 'Rice' },
    { name: 'Sides & Add-ons', icon: '🫓', count: 11, slug: 'Add-ons' },
    { name: 'Cold Drinks', icon: '🥤', count: 7, slug: 'Cold Drinks' }
  ];

  const faqs = [
    {
      q: 'Where is Chef Egg located and what are the working hours?',
      a: 'We are located on Station Road, Bilimora, Gujarat, India. Our working hours are from 11:00 AM to 11:30 PM daily, with late night operations on Fridays and Saturdays until 12:30 AM.'
    },
    {
      q: 'Are your egg dishes prepared with proper hygiene?',
      a: 'Absolutely. We follow strict standards: double-washed eggs, premium oil/ghee, and clean open kitchens where customers can view the preparation process directly.'
    },
    {
      q: 'Do you offer home delivery in Bilimora?',
      a: 'Yes, we offer direct home delivery within Bilimora city limits. Free delivery is applied automatically for orders above ₹400.'
    },
    {
      q: 'Can I book a table for large groups or family gatherings?',
      a: 'Yes, we have a premium indoor dining space. You can easily schedule a booking through our "Book Table" page.'
    }
  ];

  return (
    <div className="bg-dark-obsidian min-h-screen text-gray-200">
      
      {/* Hero Section */}
      <header className="relative py-24 md:py-32 overflow-hidden flex items-center border-b border-yellow-500/5">
        
        {/* Animated background rings */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-yellow-400/50 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Hero Intro */}
          <div className="space-y-6 animate-slide-up">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-yellow-400" />
              <span>Bilimora’s Top-Rated Egg Restaurant (4.9 ⭐)</span>
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none font-display">
              Unleash the <br />
              <span className="text-gradient-yellow-orange">Ultimate Egg</span> Fusion
            </h1>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg">
              Indulge in 39 masterfully crafted specialties from our signature Garib Rath to royal Egg Maharaja. Prepared fresh, served hot, designed to wow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {user && user.role === 'admin' ? (
                <>
                  <Link
                    to="/admin"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-yellow-400 text-black font-extrabold hover:bg-yellow-500 transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(250,204,21,0.25)]"
                  >
                    <span>Admin Dashboard</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link
                    to="/kitchen"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-yellow-400/30 text-yellow-400 bg-yellow-400/5 hover:bg-yellow-400 hover:text-black transition-all hover:scale-105 active:scale-95"
                  >
                    <span>Kitchen Panel</span>
                    <ChefHat className="w-4 h-4 ml-2" />
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/menu"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-yellow-400 text-black font-extrabold hover:bg-yellow-500 transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(250,204,21,0.25)]"
                  >
                    <span>Order Now</span>
                    <ShoppingBag className="w-4 h-4 ml-2" />
                  </Link>
                  <Link
                    to="/book-table"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-yellow-400/30 text-yellow-400 bg-yellow-400/5 hover:bg-yellow-400 hover:text-black transition-all hover:scale-105 active:scale-95"
                  >
                    <span>Book a Table</span>
                    <Calendar className="w-4 h-4 ml-2" />
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Hero Visual Mockup */}
          <div className="flex justify-center items-center relative animate-fade-in">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-yellow-400/10 to-yellow-600/5 border border-yellow-500/10 flex items-center justify-center shadow-[0_0_80px_rgba(250,204,21,0.08)]">
              
              {/* Main Visual Image */}
              <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-yellow-500/20">
                <img
                  src={heroDishMockup}
                  alt="Chef Egg Gourmet Speciality"
                  className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700 select-none"
                />
              </div>
              
              {/* Badges popping out */}
              <div className="absolute top-8 right-0 z-10 glass-panel border-yellow-500/20 px-4 py-2 rounded-2xl flex items-center gap-2">
                <span className="text-xl">🔥</span>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-semibold leading-none">FAVORITE</p>
                  <p className="text-xs font-bold text-white leading-tight">Garib Rath</p>
                </div>
              </div>

              <div className="absolute bottom-8 left-0 z-10 glass-panel border-yellow-500/20 px-4 py-2 rounded-2xl flex items-center gap-2">
                <span className="text-xl">👑</span>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-semibold leading-none">SIGNATURE</p>
                  <p className="text-xs font-bold text-white leading-tight">Egg Bahubali</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Categories Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest">Our Culinary Catalog</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mt-2">Browse Categories</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/menu?category=${cat.slug}`}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col items-center justify-center text-center group"
            >
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </span>
              <h3 className="text-white font-bold text-sm tracking-wide group-hover:text-yellow-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-gray-500 font-semibold mt-1">
                {cat.count} Items
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* About Section / Story */}
      <section className="py-20 bg-dark-slate/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest">The Chef Egg Story</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display leading-tight">
              Premium Indoor Dining with Royal Presentation
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Founded in Bilimora, Gujarat, Chef Egg began with a simple vision: to elevate the humble egg into a luxurious fine dining experience. Every recipe is created by blending specialized spice grinds with high-heat cooking techniques to craft rich, aromatic gravies that pair perfectly with soft toasted buns or traditional flatbreads.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              We focus on premium presentation, absolute hygiene, and a family-friendly atmosphere that makes every visit memorable.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-2xl font-bold text-white font-display">236+</p>
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Five-Star Reviews</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white font-display">100%</p>
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Double-Washed Eggs</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white font-display">39</p>
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Menu Masterpieces</p>
              </div>
            </div>
          </div>

          {/* Right Cards showing core values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <ShieldCheck className="w-8 h-8 text-yellow-400" />
              <h3 className="text-white font-bold text-sm font-display">Food Safety & Hygiene</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                Strict sanitization guidelines. Ingredients are sourced fresh daily, and double-washed eggs are monitored for grade and quality.
              </p>
            </div>
            
            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <Clock className="w-8 h-8 text-yellow-400" />
              <h3 className="text-white font-bold text-sm font-display">Fast Serving Times</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                Most dishes are prepared fresh and served on your table within 10 to 15 minutes of ordering.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <Award className="w-8 h-8 text-yellow-400" />
              <h3 className="text-white font-bold text-sm font-display">Expert Egg Chefs</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                Our kitchen team specializes solely in egg preparations, ensuring the perfect texture, temperature, and spice profile.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <Heart className="w-8 h-8 text-yellow-400" />
              <h3 className="text-white font-bold text-sm font-display">Dine-in Comforts</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                Wheelchair accessible, family & kid-friendly seating, high-speed WiFi, and convenient parking spaces.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Featured / Chef Recommendation Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest">Handpicked Favorites</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mt-2">Chef Recommendations</h2>
          </div>
          <Link
            to="/menu"
            className="flex items-center text-yellow-400 text-sm font-extrabold hover:text-yellow-500 transition-colors mt-4 md:mt-0 group"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Displaying 3 hard-coded chef recommended items dynamically */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recommendations.slice(0, 3).map((prod) => (
            <div key={prod._id} className="glass-panel rounded-2xl overflow-hidden flex flex-col group relative border border-yellow-500/10">
              <div className="w-full h-48 bg-neutral-900 flex items-center justify-center text-5xl">
                {prod.category === 'Rice' ? '🍛' : '🍳'}
              </div>
              <div className="p-6 space-y-3 flex-grow flex flex-col">
                <div className="flex justify-between items-start">
                  <h3 className="text-white font-extrabold text-base font-display group-hover:text-yellow-400 transition-colors">
                    {prod.name}
                  </h3>
                  <span className="text-yellow-400 font-extrabold font-display">₹{prod.price}</span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed flex-grow line-clamp-3">
                  {prod.description}
                </p>
                <div className="flex items-center gap-2 pt-2 text-[11px] text-gray-500">
                  <Clock className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Ready in {prod.preparationTime} mins</span>
                  <span className="text-white font-bold ml-auto">{prod.protein}g Protein</span>
                </div>
                <button
                  onClick={() => navigate(`/menu`)}
                  className="w-full mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs py-3 rounded-xl transition-all hover:scale-102"
                >
                  Order or View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews Slider */}
      <section className="py-20 bg-dark-slate/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest">Our Guests Love Us</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mt-2 mb-12">Customer Reviews</h2>

          {/* Simple scroll horizontal layout for reviews */}
          <div className="flex overflow-x-auto gap-6 pb-6 text-left scrollbar-thin scrollbar-thumb-neutral-800">
            {reviews.map((rev) => (
              <div key={rev._id} className="glass-panel p-6 rounded-2xl shrink-0 w-80 md:w-96 flex flex-col justify-between border border-white/5">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold text-sm">{rev.name}</span>
                    <span className="text-[10px] bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded-full border border-yellow-500/20 font-bold">
                      Verified Guest
                    </span>
                  </div>
                  <StarRating rating={rev.rating} size={14} />
                  <p className="text-gray-400 text-xs italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
                <div className="border-t border-white/5 pt-3 mt-4 flex items-center text-[10px] text-gray-500 justify-between">
                  <span>Dish: {rev.recommendedDish || 'Chef Egg Special'}</span>
                  <span>Visited: {rev.visitedDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FESTIVAL OFFERS TEASER ── */}
      {activeOffers.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-orange-400 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" /> Festival Specials
                </p>
                <h2 className="text-3xl font-extrabold text-white font-display mt-1">
                  Live Offers 🎉
                </h2>
              </div>
              <Link
                to="/festival-offers"
                className="flex items-center gap-1.5 text-yellow-400 text-xs font-bold hover:text-yellow-300 transition-colors border border-yellow-400/30 px-3 py-2 rounded-full"
              >
                All Offers <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeOffers.slice(0, 3).map((offer) => (
                <Link
                  key={offer._id}
                  to="/festival-offers"
                  className="glass-panel rounded-2xl p-5 border border-orange-500/20 hover:border-yellow-400/40 transition-all group hover:-translate-y-1 duration-300 flex gap-4 items-center"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex-shrink-0 flex flex-col items-center justify-center border"
                    style={{
                      background: `${offer.badgeColor || '#facc15'}15`,
                      borderColor: `${offer.badgeColor || '#facc15'}40`
                    }}
                  >
                    <span className="font-extrabold text-xl leading-none" style={{ color: offer.badgeColor || '#facc15' }}>
                      {offer.discountPercent}%
                    </span>
                    <span className="text-[8px] font-bold uppercase" style={{ color: offer.badgeColor || '#facc15', opacity: 0.8 }}>OFF</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm line-clamp-1">{offer.title}</p>
                    <p className="text-gray-500 text-[11px] line-clamp-2 mt-0.5">{offer.description}</p>
                    {offer.promoCode && (
                      <p className="text-yellow-400 font-mono text-xs font-bold mt-1">{offer.promoCode}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PHOTO GALLERY TEASER ── */}
      {galleryPhotos.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
                  <Images className="w-3.5 h-3.5" /> Photo Gallery
                </p>
                <h2 className="text-3xl font-extrabold text-white font-display mt-1">
                  A Feast for the Eyes
                </h2>
              </div>
              <Link
                to="/gallery"
                className="flex items-center gap-1.5 text-yellow-400 text-xs font-bold hover:text-yellow-300 transition-colors border border-yellow-400/30 px-3 py-2 rounded-full"
              >
                Full Gallery <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {galleryPhotos.map((photo, idx) => (
                <Link
                  key={photo._id}
                  to="/gallery"
                  className="block relative aspect-square rounded-2xl overflow-hidden group border border-white/5 hover:border-yellow-400/30 transition-all"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&h=300&fit=crop&q=70`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <p className="text-white text-xs font-bold line-clamp-1">{photo.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GOOGLE MAPS + CONTACT SECTION ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Find Us
            </p>
            <h2 className="text-3xl font-extrabold text-white font-display mt-2">Visit CHEF EGG</h2>
            <p className="text-gray-400 text-sm mt-2">Station Road, Bilimora, Gujarat 396321</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Map embed */}
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-72 lg:h-auto">
              <iframe
                title="Chef Egg Location"
                src="https://maps.google.com/maps?q=CHEF+EGG+Bilimora+Gujarat+India&output=embed&zoom=16"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '280px' }}
                frameBorder="0"
                loading="lazy"
                allowFullScreen
              />
            </div>

            {/* Contact details */}
            <div className="glass-panel rounded-3xl p-8 border border-white/5 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-xl font-display">Get in Touch</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white font-bold">Station Road, Bilimora</p>
                      <p className="text-gray-500 text-xs">Gujarat 396321, India</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                    <div>
                      <p className="text-white font-bold">Mon–Thu &amp; Sun</p>
                      <p className="text-gray-500 text-xs">11:00 AM – 11:30 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                    <div>
                      <p className="text-white font-bold">Fri &amp; Sat</p>
                      <p className="text-gray-500 text-xs">11:00 AM – 12:30 AM (Late Night)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-[0_4px_15px_rgba(34,197,94,0.25)]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Chat on WhatsApp
                </a>
                <a
                  href="https://www.google.com/maps/place/CHEF+EGG/@20.767328,72.9664066,814m"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-yellow-400/30 text-gray-300 hover:text-yellow-400 font-bold text-sm py-3.5 rounded-xl transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest">Frequently Asked Questions</p>
          <h2 className="text-3xl font-extrabold text-white font-display mt-2">Common Inquiries</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 transition-all"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center p-6 text-left text-white font-bold text-sm md:text-base font-display focus:outline-none hover:text-yellow-400 transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-yellow-400 text-xl font-bold">{activeFaq === idx ? '−' : '+'}</span>
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-6 text-xs md:text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4 animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── WHATSAPP FLOATING ACTION BUTTON ── */}
      <a
        href="https://wa.me/919876543210?text=Hi%20CHEF%20EGG!%20I%27d%20like%20to%20place%20an%20order%20please."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(34,197,94,0.4)] hover:shadow-[0_6px_30px_rgba(34,197,94,0.6)] transition-all hover:scale-110 group"
        title="Order via WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="absolute right-16 bg-black/80 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Order on WhatsApp
        </span>
      </a>

    </div>
  );
};

export default Home;
