const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    drill: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now, index: true },
    storagePath: { type: String, required: true },
    durationSec: { type: Number },
    deviceMeta: { type: Object },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Video', videoSchema);



