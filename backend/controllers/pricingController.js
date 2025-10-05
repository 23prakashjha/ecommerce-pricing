const routingService = require('../services/routingService');
const pricingBlue = require('../services/pricingBlue');
const pricingGreen = require('../services/pricingGreen');

async function getPrice(req, res) {
  try {
    // Extract userId from request (e.g. from query or header or auth)
    const userId = req.query.userId || null;
    // Other pricing params
    const params = req.body || {};

    const version = await routingService.decideVersion(userId);
    let result;
    if (version === 'blue') {
      result = await pricingBlue.getPrice(params);
    } else {
      result = await pricingGreen.getPrice(params);
    }

    // You may want to attach version info, metadata, etc.
    res.json({
      version: result.version,
      price: result.price
    });
  } catch (err) {
    console.error('getPrice error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  getPrice
};
