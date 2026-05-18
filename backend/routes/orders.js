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
    
    // Fetch user details for the email notifications
    const user = await User.findById(req.user.id);

    if (user) {
      const itemsHtml = items.map(item => `
        <li>
          <b>${item.name}</b> (Qty: ${item.quantity}) - $${item.price}
        </li>
      `).join('');

      // 1. Send Email Notification to Admin
      try {
        await sendEmail({
          email: process.env.EMAIL_USER, // Admin Email
          subject: `New Order Alert! Order #${order._id}`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 8px; max-width: 600px; margin: auto;">
              <h2 style="color: #6200ee; border-bottom: 2px solid #6200ee; padding-bottom: 10px;">New Order Received!</h2>
              <p>Hi Admin,</p>
              <p>You have received a new order on <b>Rainbow Crochet</b>.</p>
              
              <h3 style="color: #333;">Customer Details:</h3>
              <ul style="list-style: none; padding-left: 0;">
                <li><b>Name:</b> ${user.name}</li>
                <li><b>Email:</b> ${user.email}</li>
              </ul>

              <h3 style="color: #333;">Items Ordered:</h3>
              <ul>
                ${itemsHtml}
              </ul>
              <p style="font-size: 1.1em;"><b>Total Amount Paid:</b> <span style="color: #2e7d32; font-weight: bold;">$${totalAmount}</span></p>

              <h3 style="color: #333;">Shipping Address:</h3>
              <p style="background: #f9f9f9; padding: 10px; border-radius: 4px; font-style: italic;">
                ${shippingAddress.address}, ${shippingAddress.city},<br/>
                ${shippingAddress.state} - ${shippingAddress.postalCode},<br/>
                ${shippingAddress.country}
              </p>
              
              <p style="margin-top: 20px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 10px;">Please check the Admin Dashboard to manage this order.</p>
            </div>
          `
        });
      } catch (adminEmailError) {
        console.error('Admin notification email failed:', adminEmailError);
      }

      // 2. Send Confirmation Email to Customer
      try {
        await sendEmail({
          email: user.email, // Customer Email
          subject: `Order Confirmed! Order #${order._id}`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 8px; max-width: 600px; margin: auto;">
              <h2 style="color: #6200ee; border-bottom: 2px solid #6200ee; padding-bottom: 10px;">Thank You for Your Order!</h2>
              <p>Hi ${user.name},</p>
              <p>Your order on <b>Rainbow Crochet</b> has been placed successfully and is being processed.</p>

              <h3 style="color: #333;">Order Summary:</h3>
              <ul>
                ${itemsHtml}
              </ul>
              <p style="font-size: 1.1em;"><b>Total Amount:</b> <span style="color: #2e7d32; font-weight: bold;">$${totalAmount}</span></p>

              <h3 style="color: #333;">Shipping Address:</h3>
              <p style="background: #f9f9f9; padding: 10px; border-radius: 4px; font-style: italic;">
                ${shippingAddress.address}, ${shippingAddress.city},<br/>
                ${shippingAddress.state} - ${shippingAddress.postalCode},<br/>
                ${shippingAddress.country}
              </p>

              <p style="margin-top: 20px; font-weight: bold; color: #6200ee;">We will notify you once your order is shipped!</p>
              <p style="font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 10px; text-align: center;">Rainbow Crochet</p>
            </div>
          `
        });
      } catch (userEmailError) {
        console.error('Customer confirmation email failed:', userEmailError);
      }
    }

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
