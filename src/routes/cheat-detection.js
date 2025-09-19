const express = require('express');
const Assessment = require('../models/Assessment');
const Video = require('../models/Video');
const { authRequired } = require('../middleware/auth');
const router = express.Router();

// Comprehensive cheat detection analysis
router.post('/analyze', authRequired, async (req, res, next) => {
  try {
    const { videoId, assessmentId, metadata } = req.body;
    
    let assessment;
    if (assessmentId) {
      assessment = await Assessment.findById(assessmentId).populate('videoId');
    } else if (videoId) {
      assessment = await Assessment.findOne({ videoId }).populate('videoId');
    } else {
      return res.status(400).json({ ok: false, message: 'Missing videoId or assessmentId' });
    }
    
    if (!assessment) {
      return res.status(404).json({ ok: false, message: 'Assessment not found' });
    }
    
    // Perform comprehensive cheat detection
    const cheatAnalysis = await performCheatDetection(assessment, metadata);
    
    res.json({
      ok: true,
      assessmentId: assessment._id,
      cheatAnalysis
    });
    
  } catch (error) {
    next(error);
  }
});

async function performCheatDetection(assessment, metadata) {
  const analysis = {
    overallRisk: 0,
    riskLevel: 'LOW',
    flags: [],
    details: {},
    recommendations: []
  };
  
  // 1. Metadata Analysis
  const metadataAnalysis = analyzeMetadata(assessment.videoId, metadata);
  analysis.details.metadata = metadataAnalysis;
  analysis.overallRisk += metadataAnalysis.riskScore;
  
  // 2. Performance Anomaly Detection
  const performanceAnalysis = analyzePerformanceAnomalies(assessment);
  analysis.details.performance = performanceAnalysis;
  analysis.overallRisk += performanceAnalysis.riskScore;
  
  // 3. Temporal Analysis
  const temporalAnalysis = analyzeTemporalPatterns(assessment);
  analysis.details.temporal = temporalAnalysis;
  analysis.overallRisk += temporalAnalysis.riskScore;
  
  // 4. Device Fingerprinting
  const deviceAnalysis = analyzeDeviceFingerprint(assessment.videoId);
  analysis.details.device = deviceAnalysis;
  analysis.overallRisk += deviceAnalysis.riskScore;
  
  // 5. Cross-reference with historical data
  const historicalAnalysis = await analyzeHistoricalPatterns(assessment);
  analysis.details.historical = historicalAnalysis;
  analysis.overallRisk += historicalAnalysis.riskScore;
  
  // Normalize risk score (0-1)
  analysis.overallRisk = Math.min(1, analysis.overallRisk / 5);
  
  // Determine risk level
  if (analysis.overallRisk > 0.7) {
    analysis.riskLevel = 'HIGH';
  } else if (analysis.overallRisk > 0.4) {
    analysis.riskLevel = 'MEDIUM';
  } else {
    analysis.riskLevel = 'LOW';
  }
  
  // Generate flags and recommendations
  analysis.flags = generateCheatFlags(analysis);
  analysis.recommendations = generateRecommendations(analysis);
  
  return analysis;
}

function analyzeMetadata(video, metadata) {
  const analysis = {
    riskScore: 0,
    issues: [],
    details: {}
  };
  
  // Check video duration vs expected duration
  const expectedDuration = getExpectedDuration(video.drill);
  if (video.durationSec) {
    const durationRatio = video.durationSec / expectedDuration;
    if (durationRatio < 0.5 || durationRatio > 2.0) {
      analysis.riskScore += 0.3;
      analysis.issues.push('Unusual video duration');
    }
    analysis.details.durationRatio = durationRatio;
  }
  
  // Check device metadata consistency
  if (video.deviceMeta) {
    if (!video.deviceMeta.os || !video.deviceMeta.model) {
      analysis.riskScore += 0.2;
      analysis.issues.push('Missing device information');
    }
    
    // Check for suspicious device info
    if (video.deviceMeta.os === 'unknown' || video.deviceMeta.model === 'unknown') {
      analysis.riskScore += 0.3;
      analysis.issues.push('Suspicious device information');
    }
  }
  
  // Check upload timing
  const uploadTime = new Date(video.uploadedAt);
  const now = new Date();
  const timeDiff = (now - uploadTime) / (1000 * 60); // minutes
  
  if (timeDiff < 1) {
    analysis.riskScore += 0.1;
    analysis.issues.push('Very quick upload (possible pre-recorded)');
  }
  
  analysis.details.uploadTimeDiff = timeDiff;
  
  return analysis;
}

function analyzePerformanceAnomalies(assessment) {
  const analysis = {
    riskScore: 0,
    issues: [],
    details: {}
  };
  
  // Check for unrealistic score improvements
  const score = assessment.score;
  const kpis = assessment.kpis || {};
  
  // Check accuracy vs score correlation
  if (kpis.accuracy && score > 90 && kpis.accuracy < 0.8) {
    analysis.riskScore += 0.4;
    analysis.issues.push('High score with low accuracy');
  }
  
  // Check latency anomalies
  if (kpis.latencyMs) {
    if (kpis.latencyMs < 50) {
      analysis.riskScore += 0.3;
      analysis.issues.push('Unusually fast processing');
    } else if (kpis.latencyMs > 1000) {
      analysis.riskScore += 0.2;
      analysis.issues.push('Unusually slow processing');
    }
  }
  
  // Check cheat score from ML analysis
  if (kpis.cheatScore > 0.5) {
    analysis.riskScore += 0.5;
    analysis.issues.push('High ML cheat detection score');
  }
  
  analysis.details.score = score;
  analysis.details.accuracy = kpis.accuracy;
  analysis.details.latencyMs = kpis.latencyMs;
  analysis.details.cheatScore = kpis.cheatScore;
  
  return analysis;
}

function analyzeTemporalPatterns(assessment) {
  const analysis = {
    riskScore: 0,
    issues: [],
    details: {}
  };
  
  // Check for patterns that might indicate cheating
  const createdAt = new Date(assessment.createdAt);
  
  // Check for suspicious timing (late night, very early morning)
  const hour = createdAt.getHours();
  if (hour < 4 || hour > 23) {
    analysis.riskScore += 0.1;
    analysis.issues.push('Assessment during unusual hours');
  }
  
  // Check for rapid successive assessments
  // This would require querying other assessments, simplified for demo
  analysis.details.assessmentHour = hour;
  
  return analysis;
}

function analyzeDeviceFingerprint(video) {
  const analysis = {
    riskScore: 0,
    issues: [],
    details: {}
  };
  
  if (video.deviceMeta) {
    // Check for emulator signatures
    const model = video.deviceMeta.model?.toLowerCase() || '';
    const os = video.deviceMeta.os?.toLowerCase() || '';
    
    const emulatorSignatures = ['emulator', 'simulator', 'virtual', 'genymotion'];
    const hasEmulatorSignature = emulatorSignatures.some(sig => 
      model.includes(sig) || os.includes(sig)
    );
    
    if (hasEmulatorSignature) {
      analysis.riskScore += 0.4;
      analysis.issues.push('Possible emulator/simulator detected');
    }
    
    // Check for root/jailbreak indicators (simplified)
    if (video.deviceMeta.isRooted || video.deviceMeta.isJailbroken) {
      analysis.riskScore += 0.3;
      analysis.issues.push('Device appears to be rooted/jailbroken');
    }
    
    analysis.details.deviceMeta = video.deviceMeta;
  }
  
  return analysis;
}

async function analyzeHistoricalPatterns(assessment) {
  const analysis = {
    riskScore: 0,
    issues: [],
    details: {}
  };
  
  try {
    // Get user's previous assessments
    const previousAssessments = await Assessment.find({
      userId: assessment.userId,
      createdAt: { $lt: assessment.createdAt }
    }).sort({ createdAt: -1 }).limit(10);
    
    if (previousAssessments.length > 0) {
      const avgPreviousScore = previousAssessments.reduce((sum, a) => sum + a.score, 0) / previousAssessments.length;
      const scoreImprovement = assessment.score - avgPreviousScore;
      
      // Check for unrealistic improvement
      if (scoreImprovement > 30) {
        analysis.riskScore += 0.3;
        analysis.issues.push('Unusually large score improvement');
      }
      
      // Check for perfect consistency (might indicate cheating)
      const scoreVariance = previousAssessments.reduce((sum, a) => {
        return sum + Math.pow(a.score - avgPreviousScore, 2);
      }, 0) / previousAssessments.length;
      
      if (scoreVariance < 1 && previousAssessments.length > 3) {
        analysis.riskScore += 0.2;
        analysis.issues.push('Unusually consistent scores');
      }
      
      analysis.details.previousAssessments = previousAssessments.length;
      analysis.details.avgPreviousScore = avgPreviousScore;
      analysis.details.scoreImprovement = scoreImprovement;
      analysis.details.scoreVariance = scoreVariance;
    }
  } catch (error) {
    analysis.issues.push('Could not analyze historical patterns');
  }
  
  return analysis;
}

function getExpectedDuration(drill) {
  const durations = {
    'sprint_30m': 8,
    'push_ups': 45,
    'jumping_jacks': 90,
    'plank': 60,
    'burpees': 30
  };
  
  return durations[drill] || 30;
}

function generateCheatFlags(analysis) {
  const flags = [];
  
  if (analysis.overallRisk > 0.7) {
    flags.push('HIGH_RISK');
  } else if (analysis.overallRisk > 0.4) {
    flags.push('MEDIUM_RISK');
  } else {
    flags.push('LOW_RISK');
  }
  
  // Add specific flags based on analysis
  Object.values(analysis.details).forEach(detail => {
    if (detail.issues && detail.issues.length > 0) {
      flags.push(...detail.issues.map(issue => issue.toUpperCase().replace(/\s+/g, '_')));
    }
  });
  
  return [...new Set(flags)]; // Remove duplicates
}

function generateRecommendations(analysis) {
  const recommendations = [];
  
  if (analysis.overallRisk > 0.7) {
    recommendations.push('Manual review recommended');
    recommendations.push('Consider requiring additional verification');
  } else if (analysis.overallRisk > 0.4) {
    recommendations.push('Monitor for similar patterns');
    recommendations.push('Consider follow-up assessment');
  } else {
    recommendations.push('Assessment appears legitimate');
  }
  
  // Add specific recommendations based on issues
  Object.values(analysis.details).forEach(detail => {
    if (detail.issues) {
      detail.issues.forEach(issue => {
        if (issue.includes('duration')) {
          recommendations.push('Verify video recording settings');
        } else if (issue.includes('device')) {
          recommendations.push('Check device compatibility');
        } else if (issue.includes('accuracy')) {
          recommendations.push('Improve lighting and camera positioning');
        }
      });
    }
  });
  
  return recommendations;
}

// Get cheat detection history for a user
router.get('/history/:userId', authRequired, async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { limit = 20 } = req.query;
    
    const assessments = await Assessment.find({ userId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .populate('videoId', 'drill durationSec deviceMeta');
    
    const cheatHistory = assessments.map(assessment => ({
      id: assessment._id,
      score: assessment.score,
      cheatScore: assessment.kpis?.cheatScore || 0,
      drill: assessment.videoId?.drill,
      createdAt: assessment.createdAt,
      riskLevel: assessment.kpis?.cheatScore > 0.5 ? 'HIGH' : 
                 assessment.kpis?.cheatScore > 0.3 ? 'MEDIUM' : 'LOW'
    }));
    
    res.json({
      ok: true,
      userId,
      cheatHistory,
      summary: {
        total: cheatHistory.length,
        highRisk: cheatHistory.filter(h => h.riskLevel === 'HIGH').length,
        mediumRisk: cheatHistory.filter(h => h.riskLevel === 'MEDIUM').length,
        lowRisk: cheatHistory.filter(h => h.riskLevel === 'LOW').length
      }
    });
    
  } catch (error) {
    next(error);
  }
});

module.exports = router;




