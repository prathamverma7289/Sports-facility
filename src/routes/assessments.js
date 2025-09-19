const express = require('express');
const Assessment = require('../models/Assessment');
const { authRequired } = require('../middleware/auth');
const { requireFields } = require('../middleware/validate');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const assessments = await Assessment.find().sort({ createdAt: -1 }).limit(100);
    res.json(assessments);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const assessment = await Assessment.findById(req.params.id);
    if (!assessment) return res.status(404).json({ ok: false, message: 'Not found' });
    res.json(assessment);
  } catch (e) { next(e); }
});

router.post('/', authRequired, requireFields(['userId', 'videoId', 'score']), async (req, res, next) => {
  try {
    const { userId, videoId, score, kpis } = req.body;
    const created = await Assessment.create({ userId, videoId, score, kpis });
    res.status(201).json(created);
  } catch (e) { next(e); }
});

module.exports = router;


