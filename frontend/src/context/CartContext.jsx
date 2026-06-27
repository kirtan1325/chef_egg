import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [orderType, setOrderType] = useState('Delivery'); // Delivery, Dine-In, Takeaway
  const [tableNumber, setTableNumber] = useState('');

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('chefEggCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('chefEggCart', JSON.stringify(items));
  };

  const addToCart = (product, qty = 1) => {
    const existItem = cartItems.find((x) => x.product === product._id);

    if (existItem) {
      const updated = cartItems.map((x) =>
        x.product === product._id ? { ...x, qty: x.qty + qty } : x
      );
      saveCart(updated);
    } else {
      const newItem = {
        product: product._id,
        name: product.name,
        image: product.imageUrl,
        price: product.price,
        slug: product.slug,
        qty: qty
      };
      saveCart([...cartItems, newItem]);
    }
  };

  const removeFromCart = (id) => {
    const updated = cartItems.filter((x) => x.product !== id);
    saveCart(updated);
    if (updated.length === 0) {
      setCoupon(null);
    }
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    const updated = cartItems.map((x) =>
      x.product === id ? { ...x, qty: Number(qty) } : x
    );
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
    setCoupon(null);
    setTableNumber('');
  };

  const applyCouponCode = async (code) => {
    setCouponError('');
    try {
      const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
      const { data } = await axios.post('/api/coupons/validate', {
        code,
        cartTotal: itemsPrice
      });
      setCoupon(data);
      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.message || 'Invalid coupon code';
      setCouponError(msg);
      return { success: false, message: msg };
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponError('');
  };

  // Calculations
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  
  let discountPrice = 0;
  if (coupon) {
    if (coupon.discountType === 'Percentage') {
      discountPrice = Math.round((itemsPrice * coupon.discountValue) / 100);
    } else {
      discountPrice = coupon.discountValue;
    }
  }

  // 5% GST on Restaurant Service
  const taxPrice = Math.round((itemsPrice - discountPrice) * 0.05);

  // Delivery charge: Free above 400, else Rs 40 (only for Delivery type)
  const shippingPrice = orderType === 'Delivery' ? (itemsPrice - discountPrice > 400 ? 0 : 40) : 0;

  const totalPrice = Math.max(0, itemsPrice - discountPrice + taxPrice + shippingPrice);

  return (
    <CartContext.Provider
      value={{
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
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        applyCouponCode,
        removeCoupon,
        setOrderType,
        setTableNumber
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
