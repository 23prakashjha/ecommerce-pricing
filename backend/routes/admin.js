// backend/routes/admin.js

const express = require('express');
const router = express.Router();
const Config = require('../models/Config');

router.get('/config', async (req, res) => {
  let cfg = await Config.findOne();
  if (!cfg) {
    cfg = await Config.create({});
  }
  res.json(cfg);
});

router.post('/config', async (req, res) => {
  let cfg = await Config.findOne();
  if (!cfg) {
    cfg = await Config.create(req.body);
  } else {
    cfg.set(req.body);
    await cfg.save();
  }
  res.json(cfg);
});

module.exports = router;
