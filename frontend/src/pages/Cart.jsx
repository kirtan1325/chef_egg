import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, ShoppingBag, ArrowRight, Ticket, Percent, Plus, Minus, Info } from 'lucide-react';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    cartItems,
    coupon,
    couponError,
    orderType,
    tableNumber,
    itemsPrice,
    discountPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    removeFromCart,
    updateQty,
    applyCouponCode,
    removeCoupon,
    setOrderType,
    setTableNumber
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  // Build WhatsApp order message from cart
  const handleWhatsAppOrder = () => {
    const WHATSAPP_NUMBER = '919876543210'; // Update with real Chef Egg number
    let msg = `🍳 *CHEF EGG Order Request*\n`;
    msg += `━━━━━━━━━━━━━━━━━━\n`;
    msg += `📦 *Items:*\n`;
    cartItems.forEach(item => {
      msg += `  • ${item.name} x${item.qty} — ₹${(item.price * item.qty).toFixed(0)}\n`;
    });
    msg += `━━━━━━━━━━━━━━━━━━\n`;
    if (discountPrice > 0) msg += `🏷️ Discount: -₹${discountPrice}\n`;
    msg += `💰 *Total: ₹${totalPrice}*\n`;
    msg += `📍 Order Type: *${orderType}*`;
    if (orderType === 'Dine-In' && tableNumber) msg += ` (Table ${tableNumber})`;
    msg += `\n━━━━━━━━━━━━━━━━━━\nPlease confirm my order. Thank you! 🙏`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    await applyCouponCode(couponInput);
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-dark-obsidian flex flex-col items-center justify-center text-center px-4">
        <span className="text-6xl block mb-6 animate-pulse">🛒</span>
        <h2 className="text-2xl font-extrabold text-white font-display mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
          Looks like you haven’t added any egg specials to your cart yet. Dive into our culinary masterwork menu!
        </p>
        <Link
          to="/menu"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-sm px-8 py-3.5 rounded-full transition-all hover:scale-105"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-dark-obsidian min-h-screen py-12 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-extrabold text-white mb-8 tracking-wide font-display">
          Your Order Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Items Card List */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product}
                  className="glass-panel p-5 rounded-2xl flex items-center justify-between border border-white/5 gap-4"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl bg-neutral-900 w-12 h-12 flex items-center justify-center rounded-xl">
                      {item.slug.includes('rice') || item.slug.includes('biryani') ? '🍛' : item.slug.includes('buns') || item.slug.includes('papad') ? '🫓' : item.slug.includes('coke') || item.slug.includes('water') ? '🥤' : '🍳'}
                    </span>
                    <div>
                      <h3 className="text-white font-bold text-sm md:text-base font-display">
                        {item.name}
                      </h3>
                      <p className="text-yellow-400 text-xs font-semibold mt-0.5">
                        ₹{item.price} each
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    {/* Quantity Editors */}
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                      <button
                        onClick={() => updateQty(item.product, item.qty - 1)}
                        className="text-gray-400 hover:text-white p-1"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-white font-bold text-sm px-3">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.product, item.qty + 1)}
                        className="text-gray-400 hover:text-white p-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total Price */}
                    <span className="text-white font-bold text-sm md:text-base font-display w-16 text-right">
                      ₹{item.price * item.qty}
                    </span>

                    {/* Delete Item */}
                    <button
                      onClick={() => removeFromCart(item.product)}
                      className="text-gray-500 hover:text-red-400 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Settings Section */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider">
                Dining Preference
              </h3>
              
              {/* Tabs */}
              <div className="flex border-b border-white/5 pb-4 gap-2">
                {['Delivery', 'Dine-In', 'Takeaway'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setOrderType(type)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      orderType === type
                        ? 'bg-yellow-400 text-black border-yellow-400 font-extrabold'
                        : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Conditional Inputs */}
              {orderType === 'Dine-In' ? (
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-semibold block">Table Number (Dine-In)</label>
                  <input
                    type="text"
                    placeholder="Enter Table Number (e.g. Table 5)"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              ) : orderType === 'Delivery' ? (
                <div className="flex items-start gap-2 bg-yellow-400/5 border border-yellow-500/10 rounded-xl p-3 text-xs text-yellow-400">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>Free home delivery within Bilimora for orders exceeding ₹400 (after discounts)! Otherwise, a flat ₹40 delivery fee applies.</p>
                </div>
              ) : (
                <div className="flex items-start gap-2 bg-white/5 border border-white/5 rounded-xl p-3 text-xs text-gray-400">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>Pick up your order directly from our Bilimora kitchen counter once prepared. Ready in 10-15 minutes.</p>
                </div>
              )}
            </div>

          </div>

          {/* Cart Pricing Summary */}
          <div className="space-y-6">
            
            {/* Promo Coupon Card */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5">
              <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Ticket className="w-4 h-4 text-yellow-400" /> Apply Coupon Code
              </h3>
              
              {coupon ? (
                <div className="flex justify-between items-center bg-yellow-400/10 border border-yellow-500/20 rounded-xl p-3 text-xs">
                  <div className="flex items-center gap-2 text-yellow-400 font-bold">
                    <Percent className="w-4 h-4" />
                    <span>Applied: {coupon.code} (-₹{discountPrice})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-gray-400 hover:text-white font-bold text-xs"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="E.g. WELCOME10, EGG20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-grow bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 uppercase focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponError && (
                <p className="text-red-400 text-[11px] font-semibold mt-2">{couponError}</p>
              )}

              <div className="mt-3 text-[10px] text-gray-500">
                <p className="font-semibold mb-0.5">Available codes for test:</p>
                <ul className="list-disc pl-3.5 space-y-0.5">
                  <li>WELCOME10 (10% off - min order ₹150)</li>
                  <li>EGG20 (20% off - min order ₹500)</li>
                  <li>EGG50 (₹50 off - min order ₹300)</li>
                </ul>
              </div>
            </div>

            {/* Calculations Card */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-4">
              <h3 className="text-white font-bold text-xs uppercase tracking-wider border-b border-white/5 pb-3">
                Order Summary
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal Price</span>
                  <span className="text-white font-bold font-display">₹{itemsPrice}</span>
                </div>
                {discountPrice > 0 && (
                  <div className="flex justify-between text-yellow-400 font-bold">
                    <span>Promo Discount</span>
                    <span>-₹{discountPrice}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">GST Service Charge (5%)</span>
                  <span className="text-white font-bold font-display">₹{taxPrice}</span>
                </div>
                {orderType === 'Delivery' && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Delivery Fee</span>
                    <span className="text-white font-bold font-display">
                      {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/5 pt-4 mt-2 flex justify-between items-center">
                <span className="text-white font-extrabold text-sm uppercase">Total Due</span>
                <span className="text-yellow-400 font-extrabold text-2xl font-display">
                  ₹{totalPrice}
                </span>
              </div>

              {orderType === 'Dine-In' && !tableNumber && (
                <p className="text-yellow-400 text-[10px] text-center font-bold">
                  ⚠️ Table number is required for Dine-in
                </p>
              )}

              <button
                onClick={handleCheckout}
                disabled={orderType === 'Dine-In' && !tableNumber}
                className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-black font-extrabold text-sm py-4 rounded-xl transition-all shadow-[0_4px_15px_rgba(250,204,21,0.15)] mt-4"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* WhatsApp Order Button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-[0_4px_15px_rgba(34,197,94,0.2)] mt-2"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Order via WhatsApp
              </button>
              <p className="text-center text-gray-600 text-[10px] mt-1">Opens WhatsApp with your order details pre-filled</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;
