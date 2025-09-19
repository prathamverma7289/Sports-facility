const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true, unique: true },
    score: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
    kpis: {
      accuracy: { type: Number },
      latencyMs: { type: Number },
      cheatScore: { type: Number },
    },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Assessment', assessmentSchema);



