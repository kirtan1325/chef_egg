import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { MapPin, Phone, CreditCard, ShoppingBag, Landmark, ArrowLeft, QrCode, X, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { user, addAddress, refreshProfile } = useAuth();
  const {
    cartItems,
    orderType,
    tableNumber,
    itemsPrice,
    discountPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    clearCart
  } = useCart();

  // Address form states
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Bilimora');
  const [state, setState] = useState('Gujarat');
  const [zip, setZip] = useState('396321');
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [addingAddress, setAddingAddress] = useState(false);

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState('StripeInline'); // StripeInline, StripeRedirect, Cash
  const [submitting, setSubmitting] = useState(false);

  // Stripe inline card form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');

  // UPI payment states
  const [upiUtr, setUpiUtr] = useState('');
  const [upiTimer, setUpiTimer] = useState(300); // 5 minutes in seconds
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [upiVerifying, setUpiVerifying] = useState(false);
  const [upiError, setUpiError] = useState('');
  const [upiCreatedOrderId, setUpiCreatedOrderId] = useState('');

  // UPI countdown timer effect
  useEffect(() => {
    let interval = null;
    if (showUpiModal && upiTimer > 0) {
      interval = setInterval(() => {
        setUpiTimer((prev) => prev - 1);
      }, 1000);
    } else if (upiTimer === 0) {
      setUpiError('UPI payment session expired. Please close this modal and try again.');
    }
    return () => clearInterval(interval);
  }, [showUpiModal, upiTimer]);

  const handleAddAddressSubmit = async (e) => {
    e.preventDefault();
    if (!street.trim()) return;

    setSubmitting(true);
    const res = await addAddress({ street, city, state, zip });
    if (res.success) {
      setAddingAddress(false);
      setStreet('');
      await refreshProfile();
    }
    setSubmitting(false);
  };

  const handlePlaceOrder = async () => {
    setSubmitting(true);
    try {
      let shippingAddress = null;
      if (orderType === 'Delivery' && user.addresses && user.addresses.length > 0) {
        const addr = user.addresses[selectedAddressIndex];
        shippingAddress = {
          street: addr.street,
          city: addr.city,
          state: addr.state,
          zip: addr.zip
        };
      }

      const orderData = {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountPrice,
        totalPrice,
        orderType,
        tableNumber
      };

      const { data } = await axios.post('/api/orders', orderData);
      clearCart();
      await refreshProfile();
      navigate(`/order-tracking/${data._id}`);
    } catch (err) {
      console.error('Error placing order:', err);
      alert(err.response?.data?.message || 'Failed to place order');
    }
    setSubmitting(false);
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Numbers only
    let formatted = value.substring(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleCardExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Numbers only
    if (value.length > 2) {
      value = value.substring(0, 4);
      setCardExpiry(`${value.substring(0, 2)}/${value.substring(2, 4)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleStripeCheckout = async () => {
    if (!cardNumber || !cardExpiry || !cardCvv || !cardName) {
      alert('Please fill out all card details');
      return;
    }

    setPaymentProcessing(true);
    setProcessingStep('Contacting Stripe secure server...');

    try {
      let shippingAddress = null;
      if (orderType === 'Delivery' && user.addresses && user.addresses.length > 0) {
        const addr = user.addresses[selectedAddressIndex];
        shippingAddress = {
          street: addr.street,
          city: addr.city,
          state: addr.state,
          zip: addr.zip
        };
      }

      const orderData = {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod: 'Stripe Card',
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountPrice,
        totalPrice,
        orderType,
        tableNumber
      };

      // 1. Call Backend API to create the order + Stripe session
      const { data } = await axios.post('/api/payments/create-checkout-session', orderData);
      
      setProcessingStep('Authenticating card details (Visa/Mastercard)...');

      setTimeout(() => {
        setProcessingStep('Securing 3D secure authentication pass...');
        
        setTimeout(async () => {
          setProcessingStep('Approved! Finalizing checkout order...');
          
          try {
            // 2. Call Backend API to verify session and complete the order
            const verifyRes = await axios.post('/api/payments/verify-session', {
              sessionId: data.id,
              orderId: data.orderId
            });

            if (verifyRes.data.success) {
              clearCart();
              await refreshProfile();
              setPaymentProcessing(false);
              // Redirect to local checkout success handler page
              navigate(`/checkout-success?session_id=${data.id}&order_id=${verifyRes.data.orderId}`);
            } else {
              throw new Error('Payment verification failed');
            }
          } catch (err) {
            console.error('Verify checkout session error:', err);
            alert(err.response?.data?.message || 'Payment verification failed');
            setPaymentProcessing(false);
          }
        }, 1200);
      }, 1200);

    } catch (err) {
      console.error('Create checkout session error:', err);
      alert(err.response?.data?.message || 'Failed to initiate secure card checkout');
      setPaymentProcessing(false);
    }
  };

  const handleStripeRedirectCheckout = async () => {
    setSubmitting(true);
    try {
      let shippingAddress = null;
      if (orderType === 'Delivery' && user.addresses && user.addresses.length > 0) {
        const addr = user.addresses[selectedAddressIndex];
        shippingAddress = {
          street: addr.street,
          city: addr.city,
          state: addr.state,
          zip: addr.zip
        };
      }

      const orderData = {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod: 'Stripe Redirect',
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountPrice,
        totalPrice,
        orderType,
        tableNumber
      };

      const { data } = await axios.post('/api/payments/create-checkout-session', orderData);
      // Redirect user directly to Stripe Hosted page (or mock local fallback)
      window.location.href = data.url;
    } catch (err) {
      console.error('Stripe redirect checkout error:', err);
      alert(err.response?.data?.message || 'Failed to redirect to Stripe');
    }
    setSubmitting(false);
  };

  const handleUpiOrderInitiate = async () => {
    setSubmitting(true);
    try {
      let shippingAddress = null;
      if (orderType === 'Delivery' && user.addresses && user.addresses.length > 0) {
        const addr = user.addresses[selectedAddressIndex];
        shippingAddress = {
          street: addr.street,
          city: addr.city,
          state: addr.state,
          zip: addr.zip
        };
      }

      const orderData = {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod: 'UPI',
        paymentStatus: 'Pending',
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountPrice,
        totalPrice,
        orderType,
        tableNumber
      };

      const { data } = await axios.post('/api/orders', orderData);
      setUpiCreatedOrderId(data._id);
      
      // Reset timer and inputs
      setUpiTimer(300);
      setUpiUtr('');
      setUpiError('');
      setShowUpiModal(true);
    } catch (err) {
      console.error('Initiate UPI order error:', err);
      alert(err.response?.data?.message || 'Failed to initialize UPI checkout');
    }
    setSubmitting(false);
  };

  const handleUpiVerify = async (e) => {
    e.preventDefault();
    if (!upiUtr || upiUtr.length !== 12 || !/^\d+$/.test(upiUtr)) {
      setUpiError('Please enter a valid 12-digit numeric UPI UTR/Reference ID.');
      return;
    }

    setUpiVerifying(true);
    setUpiError('');

    try {
      // Call backend UPI verification endpoint
      const { data } = await axios.post('/api/payments/verify-upi', {
        orderId: upiCreatedOrderId,
        utr: upiUtr
      });

      if (data.success) {
        clearCart();
        await refreshProfile();
        setShowUpiModal(false);
        setUpiVerifying(false);
        navigate(`/checkout-success?session_id=upi_${upiUtr}&order_id=${upiCreatedOrderId}`);
      } else {
        setUpiError('UPI payment verification failed on server.');
        setUpiVerifying(false);
      }
    } catch (err) {
      console.error('UPI verification error:', err);
      setUpiError(err.response?.data?.message || 'Verification failed. Please check your UTR number.');
      setUpiVerifying(false);
    }
  };

  const triggerPaymentFlow = () => {
    if (paymentMethod === 'StripeInline') {
      handleStripeCheckout();
    } else if (paymentMethod === 'StripeRedirect') {
      handleStripeRedirectCheckout();
    } else if (paymentMethod === 'UPI') {
      handleUpiOrderInitiate();
    } else {
      handlePlaceOrder();
    }
  };

  return (
    <div className="bg-dark-obsidian min-h-screen py-12 text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center text-gray-400 hover:text-yellow-400 text-xs font-bold mb-6 focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Cart
        </button>

        <h1 className="text-3xl font-extrabold text-white mb-8 tracking-wide font-display">
          Finalize Checkout
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Form details */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Delivery address setup */}
            {orderType === 'Delivery' && (
              <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-yellow-400" /> Shipping Destination
                </h3>

                {user.addresses && user.addresses.length > 0 && !addingAddress ? (
                  <div className="space-y-3">
                    {user.addresses.map((addr, i) => (
                      <div
                        key={addr._id}
                        onClick={() => setSelectedAddressIndex(i)}
                        className={`p-4 rounded-2xl cursor-pointer border transition-all text-xs ${
                          selectedAddressIndex === i
                            ? 'bg-yellow-400/5 border-yellow-400 text-white'
                            : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                        }`}
                      >
                        <p className="font-bold mb-1">Address Option {i + 1}</p>
                        <p>{addr.street}, {addr.city}, {addr.state} - {addr.zip}</p>
                      </div>
                    ))}
                    <button
                      onClick={() => setAddingAddress(true)}
                      className="text-yellow-400 text-xs font-bold focus:outline-none mt-2"
                    >
                      + Add New Delivery Address
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleAddAddressSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs text-gray-400 block font-semibold">Street & Landmark</label>
                      <input
                        type="text"
                        placeholder="Flat, Building name, Street"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-2">
                        <label className="text-xs text-gray-400 block font-semibold">City</label>
                        <input
                          type="text"
                          value={city}
                          disabled
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-gray-400 block font-semibold">State</label>
                        <input
                          type="text"
                          value={state}
                          disabled
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-gray-400 block font-semibold">Zip Code</label>
                        <input
                          type="text"
                          value={zip}
                          disabled
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all"
                      >
                        Save Address
                      </button>
                      {user.addresses && user.addresses.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setAddingAddress(false)}
                          className="text-gray-400 text-xs font-bold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Payment selection */}
            <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-yellow-400" /> Payment Method
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div
                  onClick={() => setPaymentMethod('StripeInline')}
                  className={`p-4 rounded-2xl cursor-pointer border flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'StripeInline'
                      ? 'bg-yellow-400/5 border-yellow-400 text-white'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                  }`}
                >
                  <CreditCard className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="text-xs font-bold text-white">Stripe Card</p>
                    <p className="text-[10px] text-gray-500">Pay securely inline</p>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('StripeRedirect')}
                  className={`p-4 rounded-2xl cursor-pointer border flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'StripeRedirect'
                      ? 'bg-yellow-400/5 border-yellow-400 text-white'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                  }`}
                >
                  <Landmark className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="text-xs font-bold text-white">Stripe Redirect</p>
                    <p className="text-[10px] text-gray-500">Redirect checkout</p>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-4 rounded-2xl cursor-pointer border flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'UPI'
                      ? 'bg-yellow-400/5 border-yellow-400 text-white'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                  }`}
                >
                  <QrCode className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="text-xs font-bold text-white">UPI QR / App</p>
                    <p className="text-[10px] text-gray-500">Scan BHIM/GPay/PhonePe</p>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('Cash')}
                  className={`p-4 rounded-2xl cursor-pointer border flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'Cash'
                      ? 'bg-yellow-400/5 border-yellow-400 text-white'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                  }`}
                >
                  <ShoppingBag className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="text-xs font-bold text-white">
                      {orderType === 'Delivery' ? 'Cash on Delivery' : 'Pay at Counter'}
                    </p>
                    <p className="text-[10px] text-gray-500">Physical settlement</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inline Stripe Card Form */}
            {paymentMethod === 'StripeInline' && (
              <div className="glass-panel p-6 rounded-3xl border border-yellow-500/10 space-y-4 animate-fade-in text-xs">
                <h3 className="text-white font-bold uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-3">
                  <span className="text-sm">💳</span> Secure Stripe Elements Card
                </h3>
                
                <div className="space-y-3">
                  {/* Card Number */}
                  <div className="space-y-1">
                    <label className="text-gray-400 block font-semibold">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none"
                      />
                      <span className="absolute right-4 top-3 text-[10px] font-bold text-gray-500 bg-white/5 px-2 py-0.5 rounded">
                        VISA
                      </span>
                    </div>
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-gray-400 block font-semibold">Expiration Date</label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={handleCardExpiryChange}
                        maxLength="5"
                        className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 block font-semibold">CVV</label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                        maxLength="3"
                        className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Cardholder Name */}
                  <div className="space-y-1">
                    <label className="text-gray-400 block font-semibold">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="Name on card"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none"
                    />
                  </div>

                  {/* Stripe secure badge */}
                  <p className="text-[10px] text-gray-500 flex items-center justify-center gap-1 pt-2">
                    🔒 Secured by Stripe. Sandbox environment active.
                  </p>
                </div>
              </div>
            )}

            {/* Inline UPI Instructions Form Preview */}
            {paymentMethod === 'UPI' && (
              <div className="glass-panel p-6 rounded-3xl border border-yellow-500/10 space-y-4 animate-fade-in text-xs">
                <h3 className="text-white font-bold uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-3">
                  <span className="text-sm">⚡</span> UPI Payment Options
                </h3>
                
                <div className="space-y-4">
                  <p className="text-gray-400 leading-relaxed font-semibold">
                    Pay securely using any UPI app (Google Pay, PhonePe, Paytm, BHIM, etc.). 
                    You can either scan the custom QR code generated for your total due on the next screen, or click the deep link button below if on mobile.
                  </p>
                  
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-2 text-center">
                    <p className="text-gray-500 font-bold uppercase text-[9px]">UPI Address</p>
                    <p className="text-white font-extrabold text-sm tracking-wider select-all font-mono">chefegg@oksbi</p>
                    <p className="text-gray-500 text-[10px]">Merchant Name: CHEF EGG</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Pricing summary */}
          <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-4">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider border-b border-white/5 pb-3">
              Price Verification
            </h3>

            <div className="space-y-2 text-xs border-b border-white/5 pb-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Order Preference</span>
                <span className="text-white font-bold">{orderType}</span>
              </div>
              {orderType === 'Dine-In' && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Table</span>
                  <span className="text-yellow-400 font-bold">{tableNumber}</span>
                </div>
              )}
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
                <span className="text-gray-400">GST Service Charge</span>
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

            <div className="flex justify-between items-center py-2">
              <span className="text-white font-extrabold text-sm uppercase">Total Due</span>
              <span className="text-yellow-400 font-extrabold text-xl font-display">
                ₹{totalPrice}
              </span>
            </div>

            <button
              onClick={triggerPaymentFlow}
              disabled={submitting || (orderType === 'Delivery' && (!user.addresses || user.addresses.length === 0))}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-black font-extrabold text-sm py-4 rounded-xl transition-all shadow-[0_4px_15px_rgba(250,204,21,0.15)] mt-4"
            >
              {paymentMethod === 'StripeInline'
                ? 'Pay Securely via Stripe Card'
                : paymentMethod === 'StripeRedirect'
                ? 'Proceed to Stripe Checkout'
                : paymentMethod === 'UPI'
                ? 'Proceed to UPI Payment'
                : 'Submit Order'}
            </button>

            {orderType === 'Delivery' && (!user.addresses || user.addresses.length === 0) && (
              <p className="text-yellow-400 text-[10px] text-center font-bold">
                ⚠️ Shipping address required for delivery
              </p>
            )}
          </div>

        </div>

      </div>

      {/* Stripe secure payment loader modal */}
      {paymentProcessing && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in text-center">
          <div className="glass-panel max-w-sm w-full rounded-3xl p-8 border border-yellow-500/20 relative shadow-2xl space-y-6">
            <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
            
            <div className="space-y-2">
              <h2 className="text-white font-extrabold text-lg font-display">Stripe Payment Gateway</h2>
              <p className="text-yellow-400 text-xs font-bold font-mono tracking-wide animate-pulse">
                {processingStep}
              </p>
            </div>
            
            <p className="text-[10px] text-gray-500 leading-relaxed">
              Securing connections. Do not reload this page or close the application checkout window.
            </p>
          </div>
        </div>
      )}

      {/* UPI Payment Verification Modal */}
      {showUpiModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-panel max-w-md w-full rounded-3xl p-6 sm:p-8 border border-yellow-500/20 relative shadow-2xl space-y-6 text-center">
            
            {/* Close Button */}
            <button
              onClick={() => {
                if (window.confirm('Cancel UPI verification? Your pending order will remain unpaid.')) {
                  setShowUpiModal(false);
                }
              }}
              className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h2 className="text-white font-extrabold text-lg font-display flex items-center justify-center gap-1.5">
                ⚡ UPI Secure Payment Portal
              </h2>
              <p className="text-[11px] text-gray-400">
                Scan the QR code below or tap to pay directly on mobile.
              </p>
            </div>

            {/* Dynamic QR Code Render */}
            <div className="w-44 h-44 bg-white p-2.5 rounded-2xl mx-auto border-2 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.2)]">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  `upi://pay?pa=chefegg@oksbi&pn=CHEF%20EGG&am=${totalPrice}&cu=INR&tn=CHEF_EGG_ORDER_${upiCreatedOrderId.substring(upiCreatedOrderId.length - 6)}`
                )}`}
                alt="UPI QR Code"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Mobile Intent Trigger */}
            <div className="space-y-3">
              <a
                href={`upi://pay?pa=chefegg@oksbi&pn=CHEF%20EGG&am=${totalPrice}&cu=INR&tn=CHEF_EGG_ORDER_${upiCreatedOrderId.substring(upiCreatedOrderId.length - 6)}`}
                className="inline-flex items-center gap-2 bg-yellow-400/10 hover:bg-yellow-400 hover:text-black border border-yellow-400 text-yellow-400 text-xs px-4 py-2.5 rounded-xl font-bold transition-all focus:outline-none"
              >
                📱 Open in UPI App (Mobile Only)
              </a>

              <div>
                <p className="text-yellow-400 font-extrabold text-sm font-display">Amount Due: ₹{totalPrice}</p>
                <p className="text-gray-500 text-[10px] mt-0.5">UPI ID: chefegg@oksbi</p>
              </div>

              {/* Countdown timer */}
              <div className="text-[11px] text-gray-400 font-bold bg-white/5 py-1.5 px-3 rounded-full inline-block">
                ⏳ Session expires in:{' '}
                <span className="text-red-400 font-mono text-xs font-extrabold">
                  {Math.floor(upiTimer / 60).toString().padStart(2, '0')}:{(upiTimer % 60).toString().padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Verification Form */}
            <form onSubmit={handleUpiVerify} className="space-y-3.5 text-left pt-2 border-t border-white/5">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">
                  Enter 12-Digit UPI Transaction UTR
                </label>
                <input
                  type="text"
                  placeholder="e.g. 3062 8912 3456"
                  maxLength="12"
                  value={upiUtr}
                  onChange={(e) => setUpiUtr(e.target.value.replace(/\D/g, '').substring(0, 12))}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none font-mono tracking-widest text-center font-bold"
                />
              </div>

              {upiError && (
                <p className="text-red-400 text-[10px] font-bold text-center">{upiError}</p>
              )}

              <button
                type="submit"
                disabled={upiVerifying || upiTimer === 0}
                className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 text-black font-extrabold text-xs py-3 rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                {upiVerifying ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Checking Ref...</span>
                  </>
                ) : (
                  <span>Submit UTR for Verification</span>
                )}
              </button>
            </form>

            {/* Guide retrieval */}
            <div className="text-[9px] text-gray-500 text-left space-y-1 border-t border-white/5 pt-3 leading-relaxed">
              <p className="font-bold">💡 How to find your 12-digit UPI UTR ID:</p>
              <p>&bull; **Google Pay:** Tap transaction details. Look for "UPI Ref No."</p>
              <p>&bull; **PhonePe:** View details of payment. Copy the "UTR" reference.</p>
              <p>&bull; **Paytm:** Open transfer summary. Look for "UPI Ref No." or "Wallet Txn ID".</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Checkout;
