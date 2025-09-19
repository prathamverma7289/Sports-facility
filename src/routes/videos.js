const express = require('express');
const Video = require('../models/Video');
const { authRequired } = require('../middleware/auth');
const { requireFields } = require('../middleware/validate');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const videos = await Video.find().sort({ uploadedAt: -1 }).limit(100);
    res.json(videos);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ ok: false, message: 'Not found' });
    res.json(video);
  } catch (e) { next(e); }
});

router.post('/', authRequired, requireFields(['userId', 'drill', 'storagePath']), async (req, res, next) => {
  try {
    const { userId, drill, storagePath, durationSec, deviceMeta } = req.body;
    const created = await Video.create({ userId, drill, storagePath, durationSec, deviceMeta });
    res.status(201).json(created);
  } catch (e) { next(e); }
});

module.exports = router;


