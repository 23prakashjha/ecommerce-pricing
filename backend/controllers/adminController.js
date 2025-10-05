const RoutingConfig = require('../models/Config');

async function getConfig(req, res) {
  let config = await RoutingConfig.findOne({});
  if (!config) {
    config = new RoutingConfig();
    await config.save();
  }
  res.json(config);
}

async function updateConfig(req, res) {
  const { greenPercentage, sticky, overrides } = req.body;
  let config = await RoutingConfig.findOne({});
  if (!config) {
    config = new RoutingConfig();
  }
  if (greenPercentage !== undefined) config.greenPercentage = greenPercentage;
  if (sticky !== undefined) config.sticky = sticky;
  if (overrides !== undefined) {
    // expects overrides is object mapping userId → "blue"/"green"
    config.overrides = overrides;
  }
  config.updatedAt = new Date();
  await config.save();
  res.json(config);
}

module.exports = {
  getConfig,
  updateConfig
};
