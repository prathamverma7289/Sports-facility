const express = require('express');
const User = require('../models/User');
const Video = require('../models/Video');
const Assessment = require('../models/Assessment');
const router = express.Router();

router.get('/stats', async (req, res, next) => {
  try {
    const [totalUsers, totalVideos, totalAssessments, assessments] = await Promise.all([
      User.countDocuments(),
      Video.countDocuments(),
      Assessment.countDocuments(),
      Assessment.find().populate('userId', 'name email')
    ]);

    const avgScore = assessments.length ? assessments.reduce((sum, a) => sum + a.score, 0) / assessments.length : 0;

    // Score distribution (0-20, 21-40, 41-60, 61-80, 81-100)
    const scoreRanges = [
      { range: '0-20', count: 0 },
      { range: '21-40', count: 0 },
      { range: '41-60', count: 0 },
      { range: '61-80', count: 0 },
      { range: '81-100', count: 0 }
    ];
    
    assessments.forEach(a => {
      if (a.score <= 20) scoreRanges[0].count++;
      else if (a.score <= 40) scoreRanges[1].count++;
      else if (a.score <= 60) scoreRanges[2].count++;
      else if (a.score <= 80) scoreRanges[3].count++;
      else scoreRanges[4].count++;
    });

    // Last 7 days assessments
    const dailyAssessments = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      
      const count = await Assessment.countDocuments({
        createdAt: { $gte: start, $lte: end }
      });
      
      dailyAssessments.push({
        date: date.toISOString().split('T')[0],
        count
      });
    }

    res.json({
      totalUsers,
      totalVideos,
      totalAssessments,
      avgScore,
      scoreDistribution: scoreRanges,
      dailyAssessments
    });
  } catch (e) { next(e); }
});

module.exports = router;




