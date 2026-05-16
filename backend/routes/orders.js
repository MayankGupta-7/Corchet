const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const sendEmail = require('../utils/email');
const User = require('../models/User');

// @route   POST api/orders
// @desc    Create a new order
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentId } = req.body;

    const newOrder = new Order({
      user: req.user.id,
      items,
      totalAmount,
      shippingAddress,
      paymentId,
      paymentStatus: 'Paid'
    });

    const order = await newOrder.save();
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/orders/myorders
// @desc    Get user orders
// @access  Private
router.get('/myorders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/orders/all
// @desc    Get all orders (Admin only)
// @access  Private/Admin
router.get('/all', [auth, admin], async (req, res) => {
  try {
    console.log('Admin orders request received from user:', req.user.id);
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    console.log('Total orders found in DB:', orders.length);
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/orders/:id/status
// @desc    Update order status (Admin only)
// @access  Private/Admin
router.put('/:id/status', [auth, admin], async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.id || req.params.id).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();

    // Notify user via email
    try {
      await sendEmail({
        email: order.user.email,
        subject: `Order Update: Your order is now ${status}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Order Status Updated</h2>
            <p>Hi ${order.user.name},</p>
            <p>Your order for <b>Rainbow Crochet</b> has been updated to: <span style="font-weight: bold; color: #6200ee;">${status}</span></p>
            <p>Thank you for shopping with us!</p>
          </div>
        `
      });
    } catch (emailError) {
      console.error('Notification email failed:', emailError);
    }

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
