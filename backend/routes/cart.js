const express = require('express');
const router = express.Router();
const Config = require('../models/Config');

let cart = {}; // In-memory cart per userId

router.post('/add', async (req, res) => {
  const { userId, product } = req.body;
  const { base, multiplier, discount } = product;

  // Load config for pricing
  const config = await Config.findOne();
  let version = 'blue';

  if (userId && config?.overrides?.[userId]) {
    version = config.overrides[userId];
  } else {
    version = Math.random() * 100 < config.greenPercentage ? 'green' : 'blue';
  }

  // Calculate final price
  let price = base * multiplier;
  if (version === 'green') {
    price -= discount;
  }

  const cartItem = {
    ...product,
    version,
    price: parseFloat(price.toFixed(2)),
  };

  // Add to cart
  if (!cart[userId]) cart[userId] = [];
  cart[userId].push(cartItem);

  res.json({ message: 'Added to cart', cart: cart[userId] });
});

router.get('/:userId', (req, res) => {
  const userCart = cart[req.params.userId] || [];
  res.json(userCart);
});

module.exports = router;
