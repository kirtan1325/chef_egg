import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Tag, Clock, Zap, Gift, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
};

const getTimeRemaining = (validUntil) => {
  const now = new Date();
  const end = new Date(validUntil);
  const diff = end - now;
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return { text: `${days}d ${hours}h left`, urgent: days <= 2 };
  if (hours > 0) return { text: `${hours}h ${minutes}m left`, urgent: true };
  return { text: `${minutes}m left`, urgent: true };
};

const isOfferActive = (offer) => {
  const now = new Date();
  return offer.isActive && new Date(offer.validFrom) <= now && new Date(offer.validUntil) >= now;
};

const OfferCard = ({ offer }) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const active = isOfferActive(offer);
  const timeLeft = getTimeRemaining(offer.validUntil);

  const handleCopyCode = () => {
    if (offer.promoCode) {
      navigator.clipboard.writeText(offer.promoCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border transition-all duration-300 ${
        active
          ? 'border-yellow-400/30 shadow-[0_0_25px_rgba(250,204,21,0.08)] hover:shadow-[0_0_35px_rgba(250,204,21,0.15)] hover:-translate-y-1'
          : 'border-white/5 opacity-60'
      }`}
    >
      {/* Banner Image */}
      {offer.bannerImage && (
        <div className="relative h-40 overflow-hidden">
          <img
            src={offer.bannerImage}
            alt={offer.title}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
        </div>
      )}

      {/* Content */}
      <div className="bg-dark-obsidian/95 backdrop-blur-sm p-5 space-y-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {active ? (
                <span className="inline-flex items-center gap-1 bg-green-500/15 border border-green-500/30 text-green-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Live Now
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-gray-500/15 border border-gray-500/30 text-gray-500 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  Expired
                </span>
              )}
              <span className="text-[10px] font-bold text-gray-500 uppercase bg-white/5 px-2 py-0.5 rounded-full">
                {offer.applicableOn === 'all' ? 'All Orders' : offer.applicableOn}
              </span>
            </div>
            <h3 className="text-white font-extrabold text-lg font-display leading-tight">{offer.title}</h3>
          </div>

          {/* Discount badge */}
          <div
            className="flex-shrink-0 w-16 h-16 rounded-2xl flex flex-col items-center justify-center border"
            style={{
              background: `${offer.badgeColor || '#facc15'}15`,
              borderColor: `${offer.badgeColor || '#facc15'}40`
            }}
          >
            <span className="font-extrabold text-xl leading-none" style={{ color: offer.badgeColor || '#facc15' }}>
              {offer.discountPercent}%
            </span>
            <span className="text-[9px] font-bold uppercase" style={{ color: offer.badgeColor || '#facc15', opacity: 0.8 }}>
              OFF
            </span>
          </div>
        </div>

        {/* Description */}
        <div>
          <p className={`text-gray-400 text-sm leading-relaxed ${!expanded ? 'line-clamp-2' : ''}`}>
            {offer.description}
          </p>
          {offer.description.length > 100 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-yellow-400 text-[11px] font-bold flex items-center gap-0.5 mt-1 focus:outline-none"
            >
              {expanded ? <><ChevronUp className="w-3 h-3" /> Less</> : <><ChevronDown className="w-3 h-3" /> Read more</>}
            </button>
          )}
        </div>

        {/* Countdown timer */}
        {active && timeLeft && (
          <div className={`flex items-center gap-2 text-xs font-bold rounded-xl px-3 py-2 border ${
            timeLeft.urgent
              ? 'bg-red-500/10 border-red-500/20 text-red-400'
              : 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400'
          }`}>
            <Clock className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{timeLeft.text} • Hurry!</span>
          </div>
        )}

        {/* Dates */}
        <div className="flex items-center gap-2 text-[11px] text-gray-500">
          <Tag className="w-3 h-3" />
          <span>{formatDate(offer.validFrom)} — {formatDate(offer.validUntil)}</span>
        </div>

        {/* Promo code */}
        {offer.promoCode && (
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-white/5 border border-dashed border-yellow-400/30 rounded-xl py-2.5 px-3 text-center">
              <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-0.5">Promo Code</p>
              <p className="text-yellow-400 font-extrabold font-mono text-base tracking-widest">{offer.promoCode}</p>
            </div>
            <button
              onClick={handleCopyCode}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                copied
                  ? 'bg-green-500/10 border-green-500/30 text-green-400'
                  : 'bg-yellow-400/10 border-yellow-400/30 text-yellow-400 hover:bg-yellow-400 hover:text-black'
              }`}
            >
              {copied ? <><Check className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const FestivalOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('active');

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/festival-offers');
      setOffers(data);
    } catch (err) {
      console.error('Failed to load offers:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  const displayedOffers = offers.filter((o) => {
    if (filter === 'active') return isOfferActive(o);
    if (filter === 'expired') return !isOfferActive(o);
    return true;
  });

  const activeCount = offers.filter(isOfferActive).length;

  return (
    <div className="bg-dark-obsidian min-h-screen text-gray-200">

      {/* Hero */}
      <div className="relative overflow-hidden py-20 px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-yellow-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.08)_0%,transparent_70%)] pointer-events-none" />

        {/* Floating emoji decorations */}
        <div className="absolute top-8 left-12 text-3xl animate-bounce opacity-40" style={{ animationDuration: '3s' }}>🎉</div>
        <div className="absolute top-12 right-16 text-2xl animate-bounce opacity-30" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>🥚</div>
        <div className="absolute bottom-8 left-20 text-2xl animate-bounce opacity-30" style={{ animationDuration: '4s', animationDelay: '1s' }}>🍳</div>
        <div className="absolute bottom-10 right-12 text-3xl animate-bounce opacity-40" style={{ animationDuration: '3.5s' }}>🎊</div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-400/10 border border-orange-400/20 rounded-full px-4 py-1.5 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Gift className="w-3.5 h-3.5" /> Festival Offers
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white font-display mb-4 leading-tight">
            Celebrate & <span className="text-yellow-400">Save Big</span>
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-lg mx-auto">
            Exclusive deals and festival specials from CHEF EGG — because every occasion deserves the finest egg cuisine!
          </p>

          {activeCount > 0 && (
            <div className="mt-5 inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 text-green-400 text-xs font-bold">
              <Zap className="w-3.5 h-3.5" />
              {activeCount} offer{activeCount > 1 ? 's' : ''} currently live!
            </div>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="sticky top-0 z-20 bg-dark-obsidian/90 backdrop-blur-md border-b border-white/5 py-3 px-4">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          {[
            { key: 'active', label: '🟢 Active Offers' },
            { key: 'all', label: '📋 All Offers' },
            { key: 'expired', label: '⏳ Expired' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                filter === tab.key
                  ? 'bg-yellow-400 text-black border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:border-yellow-400/50 hover:text-yellow-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Offers Grid */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-3xl bg-white/5 animate-pulse h-64" style={{ animationDelay: `${i * 100}ms` }} />
            ))}
          </div>
        ) : displayedOffers.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <div className="text-5xl">🎁</div>
            <p className="text-gray-500 font-bold text-lg">
              {filter === 'active' ? 'No active offers right now.' : 'No offers found.'}
            </p>
            <p className="text-gray-600 text-sm">
              {filter === 'active'
                ? 'Stay tuned — festival specials are coming soon!'
                : 'Switch to "All Offers" to see past promotions.'}
            </p>
            {filter === 'active' && (
              <button
                onClick={() => setFilter('all')}
                className="mt-2 text-yellow-400 text-xs font-bold border border-yellow-400/30 px-4 py-2 rounded-full hover:bg-yellow-400/10 transition-all"
              >
                View All Offers
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayedOffers.map((offer) => (
              <OfferCard key={offer._id} offer={offer} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto px-4 pb-16 text-center">
        <div className="glass-panel rounded-3xl p-8 border border-white/5">
          <p className="text-2xl font-extrabold text-white font-display mb-2">Miss an Offer?</p>
          <p className="text-gray-400 text-sm mb-5">
            Follow us on WhatsApp or visit us to never miss a CHEF EGG deal again! 🍳
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi%20CHEF%20EGG!%20Please%20add%20me%20to%20your%20offers%20list."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-[0_4px_15px_rgba(34,197,94,0.3)]"
          >
            📱 Get Offers on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default FestivalOffers;
