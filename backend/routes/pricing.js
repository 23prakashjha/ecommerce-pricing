const express = require('express');
const router = express.Router();
const Config = require('../models/Config'); // or a placeholder object if you're not using Mongo yet

router.post('/get', async (req, res) => {
  const { base, multiplier, userId } = req.body;

  // You can mock config if DB is not set up
  const config = {
    greenPercentage: 50, // 50% of users get green pricing
    overrides: {
      user1: 'green',
      user2: 'blue'
    }
  };

  let version = 'blue';
  if (userId && config.overrides[userId]) {
    version = config.overrides[userId];
  } else {
    version = Math.random() * 100 < config.greenPercentage ? 'green' : 'blue';
  }

  let price = base * multiplier;

  if (version === 'green') {
    price = price - 15; // 💰 Apply $15 discount
  }

  res.json({
    version,
    price: parseFloat(price.toFixed(2))
  });
});

module.exports = router;
