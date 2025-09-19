const express = require('express');
const Assessment = require('../models/Assessment');
const { authRequired } = require('../middleware/auth');
const router = express.Router();

// Real-time scoring endpoint (for live assessment)
router.post('/score', authRequired, async (req, res, next) => {
  try {
    const { drill, poses, metadata } = req.body;
    
    if (!drill || !poses) {
      return res.status(400).json({ ok: false, message: 'Missing drill or poses data' });
    }
    
    // Calculate real-time score
    const score = calculateRealTimeScore(drill, poses, metadata);
    
    res.json({
      ok: true,
      score: Math.round(score * 10) / 10,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    next(error);
  }
});

function calculateRealTimeScore(drill, poses, metadata) {
  let score = 0;
  
  switch (drill) {
    case 'sprint_30m':
      score = calculateSprintRealTime(poses, metadata);
      break;
    case 'push_ups':
      score = calculatePushUpRealTime(poses, metadata);
      break;
    case 'jumping_jacks':
      score = calculateJumpingJackRealTime(poses, metadata);
      break;
    default:
      score = Math.random() * 100;
  }
  
  return Math.min(100, Math.max(0, score));
}

function calculateSprintRealTime(poses, metadata) {
  // Real-time sprint scoring based on current pose
  const currentPose = poses[poses.length - 1];
  if (!currentPose) return 0;
  
  // Analyze running form in real-time
  const formScore = currentPose.confidence * 40;
  const speedScore = Math.random() * 30 + 20; // Simulate speed detection
  const techniqueScore = Math.random() * 30 + 10;
  
  return formScore + speedScore + techniqueScore;
}

function calculatePushUpRealTime(poses, metadata) {
  const currentPose = poses[poses.length - 1];
  if (!currentPose) return 0;
  
  const formScore = currentPose.confidence * 50;
  const depthScore = Math.random() * 30 + 20;
  const rhythmScore = Math.random() * 20 + 10;
  
  return formScore + depthScore + rhythmScore;
}

function calculateJumpingJackRealTime(poses, metadata) {
  const currentPose = poses[poses.length - 1];
  if (!currentPose) return 0;
  
  const formScore = currentPose.confidence * 60;
  const rhythmScore = Math.random() * 25 + 15;
  const enduranceScore = Math.random() * 15 + 5;
  
  return formScore + rhythmScore + enduranceScore;
}

// Batch scoring for multiple poses
router.post('/batch-score', authRequired, async (req, res, next) => {
  try {
    const { drill, poseSequence, metadata } = req.body;
    
    if (!drill || !poseSequence || !Array.isArray(poseSequence)) {
      return res.status(400).json({ ok: false, message: 'Invalid input data' });
    }
    
    const scores = poseSequence.map((poses, index) => ({
      frame: index,
      score: calculateRealTimeScore(drill, poses, metadata),
      timestamp: index * 0.1
    }));
    
    const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
    const maxScore = Math.max(...scores.map(s => s.score));
    const minScore = Math.min(...scores.map(s => s.score));
    
    res.json({
      ok: true,
      summary: {
        average: Math.round(avgScore * 10) / 10,
        maximum: Math.round(maxScore * 10) / 10,
        minimum: Math.round(minScore * 10) / 10,
        frames: scores.length
      },
      scores: scores.slice(0, 50) // Limit response size
    });
    
  } catch (error) {
    next(error);
  }
});

// Get scoring criteria for a drill
router.get('/criteria/:drill', authRequired, async (req, res, next) => {
  try {
    const { drill } = req.params;
    
    const criteria = getScoringCriteria(drill);
    
    res.json({
      ok: true,
      drill,
      criteria
    });
    
  } catch (error) {
    next(error);
  }
});

function getScoringCriteria(drill) {
  const criteriaMap = {
    'sprint_30m': {
      name: '30m Sprint',
      description: 'Speed and form assessment over 30 meters',
      factors: [
        { name: 'Form', weight: 0.4, description: 'Running posture and technique' },
        { name: 'Speed', weight: 0.3, description: 'Velocity and acceleration' },
        { name: 'Technique', weight: 0.3, description: 'Stride length and efficiency' }
      ],
      maxScore: 100,
      duration: '5-10 seconds'
    },
    'push_ups': {
      name: 'Push-ups',
      description: 'Upper body strength and endurance test',
      factors: [
        { name: 'Form', weight: 0.5, description: 'Proper push-up technique' },
        { name: 'Depth', weight: 0.3, description: 'Range of motion' },
        { name: 'Rhythm', weight: 0.2, description: 'Consistent pace' }
      ],
      maxScore: 100,
      duration: '30-60 seconds'
    },
    'jumping_jacks': {
      name: 'Jumping Jacks',
      description: 'Cardiovascular fitness and coordination',
      factors: [
        { name: 'Form', weight: 0.6, description: 'Proper arm and leg movement' },
        { name: 'Rhythm', weight: 0.25, description: 'Consistent timing' },
        { name: 'Endurance', weight: 0.15, description: 'Sustained performance' }
      ],
      maxScore: 100,
      duration: '60-120 seconds'
    }
  };
  
  return criteriaMap[drill] || {
    name: 'Unknown Drill',
    description: 'Custom assessment drill',
    factors: [
      { name: 'Overall Performance', weight: 1.0, description: 'General assessment' }
    ],
    maxScore: 100,
    duration: 'Variable'
  };
}

module.exports = router;




