const express = require('express');
const User = require('../models/User');
const { authRequired } = require('../middleware/auth');
const { requireFields } = require('../middleware/validate');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).limit(100);
    res.json(users);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ ok: false, message: 'Not found' });
    res.json(user);
  } catch (e) { next(e); }
});

router.post('/', authRequired, requireFields(['email', 'name']), async (req, res, next) => {
  try {
    const { email, name, role } = req.body;
    const created = await User.create({ email, name, role });
    res.status(201).json(created);
  } catch (e) { next(e); }
});

module.exports = router;


