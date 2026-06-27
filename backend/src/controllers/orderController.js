const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    discountPrice,
    totalPrice,
    orderType,
    tableNumber
  } = req.body;

  try {
    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    // Deduct stock for products
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock = Math.max(0, product.stock - item.qty);
        product.inStock = product.stock > 0;
        await product.save();
      }
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      discountPrice,
      totalPrice,
      orderType,
      tableNumber,
      // For simulator sake, mock successful transaction if it's UPI/GPay
      paymentStatus: paymentMethod === 'Cash' ? 'Pending' : 'Completed',
      transactionId: paymentMethod === 'Cash' ? '' : 'TXN-' + Math.random().toString(36).substring(2, 9).toUpperCase()
    });

    const createdOrder = await order.save();

    // Reward points logic: Add 5% of order value as points
    const pointsAwarded = Math.floor(totalPrice * 0.05);
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { points: pointsAwarded }
    });

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email phone');

    if (order) {
      // Security: Only user who placed it or admin can view
      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to view this order' });
      }
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'id name').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  const { status, paymentStatus } = req.body;

  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      if (status) order.status = status;
      if (paymentStatus) order.paymentStatus = paymentStatus;
      order.updatedAt = Date.now();

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Admin Dashboard Stats
// @route   GET /api/orders/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const orders = await Order.find({});
    
    // Revenue calculations
    const totalRevenue = orders
      .filter(o => o.paymentStatus === 'Completed' || o.status === 'Delivered')
      .reduce((acc, curr) => acc + curr.totalPrice, 0);

    const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;
    const activeOrdersCount = orders.filter(o => ['Confirmed', 'Preparing', 'Out for Delivery'].includes(o.status)).length;
    const completedOrdersCount = orders.filter(o => o.status === 'Delivered').length;
    const cancelledOrdersCount = orders.filter(o => o.status === 'Cancelled').length;

    // Daily Sales Breakdown (Past 7 Days mock summary)
    const dailySales = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateString = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      // Get sum for this day
      const daySum = orders
        .filter(o => {
          const orderDate = new Date(o.createdAt);
          return orderDate.getDate() === d.getDate() && orderDate.getMonth() === d.getMonth();
        })
        .reduce((sum, o) => sum + o.totalPrice, 0);

      dailySales.push({ date: dateString, amount: Math.round(daySum) });
    }

    // Popular dishes statistics
    const dishCountMap = {};
    orders.forEach(o => {
      o.orderItems.forEach(item => {
        dishCountMap[item.name] = (dishCountMap[item.name] || 0) + item.qty;
      });
    });

    const popularDishes = Object.keys(dishCountMap).map(key => ({
      name: key,
      quantity: dishCountMap[key]
    })).sort((a, b) => b.quantity - a.quantity).slice(0, 5);

    res.json({
      totalRevenue,
      totalOrders: orders.length,
      statusCounts: {
        pending: pendingOrdersCount,
        active: activeOrdersCount,
        completed: completedOrdersCount,
        cancelled: cancelledOrdersCount
      },
      dailySales,
      popularDishes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrderById,
  getMyOrders,
  getOrders,
  updateOrderStatus,
  getAdminStats
};
