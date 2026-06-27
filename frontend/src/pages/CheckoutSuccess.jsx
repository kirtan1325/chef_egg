import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const sessionId = searchParams.get('session_id');
  const queryOrderId = searchParams.get('order_id');

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId || !queryOrderId) {
        setErrorMsg('Invalid session parameters.');
        setLoading(false);
        return;
      }

      try {
        const { data } = await axios.post('/api/payments/verify-session', {
          sessionId,
          orderId: queryOrderId
        });

        if (data.success) {
          setSuccess(true);
          setOrderId(data.orderId);
          clearCart();
        } else {
          setErrorMsg('Stripe transaction verification failed.');
        }
      } catch (err) {
        console.error('Verify error:', err);
        setErrorMsg(err.response?.data?.message || 'Payment verification encountered an error.');
      }
      setLoading(false);
    };

    verifyPayment();
  }, [sessionId, queryOrderId]);

  return (
    <div className="bg-dark-obsidian min-h-[80vh] flex items-center justify-center p-4 text-gray-200">
      <div className="glass-panel max-w-md w-full rounded-3xl p-8 border border-white/5 shadow-2xl text-center space-y-6">
        
        {loading ? (
          <div className="space-y-4">
            <Loader2 className="w-12 h-12 text-yellow-400 animate-spin mx-auto" />
            <h2 className="text-xl font-bold text-white font-display">Verifying Transaction</h2>
            <p className="text-gray-400 text-xs leading-relaxed">
              Verifying your payment credentials with Stripe. Do not close or refresh this page.
            </p>
          </div>
        ) : success ? (
          <div className="space-y-6">
            <div className="w-16 h-16 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto text-green-400">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white font-display">Payment Approved!</h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                Thank you! Your transaction was successfully processed by Stripe. Your order is now preparing.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 text-left text-xs border border-white/5">
              <p className="text-gray-400">
                <strong className="text-gray-500 font-bold block mb-1">Stripe Checkout Reference:</strong>
                <span className="font-mono break-all">{sessionId}</span>
              </p>
            </div>

            <Link
              to={`/order-tracking/${orderId}`}
              className="w-full block bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-sm py-3.5 rounded-xl transition-all text-center"
            >
              Track Order Progress
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="w-16 h-16 bg-red-500/20 border border-red-500/30 rounded-full flex items-center justify-center mx-auto text-red-400">
              <AlertTriangle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">Verification Failed</h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                {errorMsg || 'We were unable to verify your checkout credentials.'}
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                to="/cart"
                className="flex-1 bg-white/5 hover:bg-white/10 text-gray-300 font-bold text-xs py-3 rounded-xl transition-all text-center"
              >
                Back to Cart
              </Link>
              <Link
                to="/dashboard"
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xs py-3 rounded-xl transition-all text-center"
              >
                My Profile
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CheckoutSuccess;
