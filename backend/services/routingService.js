const RoutingConfig = require('../models/Config');

// Utility: random integer between 0 and 100 inclusive
function randomInt100() {
  return Math.floor(Math.random() * 101);
}

/**
 * Decide whether this request should go to "blue" or "green"
 * based on config and optionally userId
 */
async function decideVersion(userId) {
  let config = await RoutingConfig.findOne({});
  if (!config) {
    // If no config saved, default to all blue
    return 'blue';
  }

  // Check override
  if (config.overrides && userId && config.overrides.has(userId)) {
    return config.overrides.get(userId); // "blue" or "green"
  }

  // Sticky logic: we could store for each user what version they got last time
  // (for simplicity, we skip persistent sticky here)

  // Percentage split
  const greenPct = config.greenPercentage || 0;
  const rnd = randomInt100();
  if (rnd < greenPct) {
    return 'green';
  } else {
    return 'blue';
  }
}

module.exports = {
  decideVersion
};
