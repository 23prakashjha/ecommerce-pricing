// backend/models/Config.js

const mongoose = require('mongoose');

const ConfigSchema = new mongoose.Schema({
  greenPercentage: { type: Number, default: 50 },
  sticky: { type: Boolean, default: true },
  overrides: { type: Object, default: {} }
});

module.exports = mongoose.model('Config', ConfigSchema);
