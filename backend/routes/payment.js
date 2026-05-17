const express = require('express');
const router = express.Router();
const stripeKey = process.env.STRIPE_SECRET_KEY || 'sk_test_dummy_key';
const stripe = require('stripe')(stripeKey);
const auth = require('../middleware/auth');

// @route   POST api/payment/create-intent
// @desc    Create a payment intent for Stripe
// @access  Private
router.post('/create-intent', auth, async (req, res) => {
  try {
    const { amount } = req.body;

    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // amount in cents
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Payment Server Error');
  }
});

module.exports = router;
