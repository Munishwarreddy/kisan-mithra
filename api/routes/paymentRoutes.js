const express = require('express');
const router = express.Router();
const {
  createPaymentIntent,
  handlePaymentSuccess,
  handlePaymentFailure,
  getPaymentDetails,
  processRefund,
  handleWebhook,
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

// Public route for webhook (Stripe will call this)
// Note: This should use raw body parser, not JSON parser
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

// Protected routes
router.post('/create-intent', protect, authorize('consumer'), createPaymentIntent);
router.post('/success', protect, authorize('consumer'), handlePaymentSuccess);
router.post('/failure', protect, authorize('consumer'), handlePaymentFailure);
router.get('/:paymentIntentId', protect, getPaymentDetails);
router.post('/refund', protect, authorize('admin', 'farmer'), processRefund);

module.exports = router;
