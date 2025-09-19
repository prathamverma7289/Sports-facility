// Initialize krida_ai database, create collections, indexes, and seed sample data
use('krida_ai');

// Create collections if they don't exist
if (!db.getCollectionNames().includes('users')) {
  db.createCollection('users');
}
if (!db.getCollectionNames().includes('videos')) {
  db.createCollection('videos');
}
if (!db.getCollectionNames().includes('assessments')) {
  db.createCollection('assessments');
}

// Indexes
try { db.users.createIndex({ email: 1 }, { unique: true }); } catch (e) { /* ignore */ }
try { db.videos.createIndex({ userId: 1, uploadedAt: -1 }); } catch (e) { /* ignore */ }
try { db.assessments.createIndex({ userId: 1, createdAt: -1 }); } catch (e) { /* ignore */ }
try { db.assessments.createIndex({ videoId: 1 }, { unique: true }); } catch (e) { /* ignore */ }

// Seed sample documents only if empty
const now = new Date();
if (db.users.countDocuments() === 0) {
  const u1 = db.users.insertOne({ email: 'athlete1@example.com', name: 'Athlete One', role: 'athlete', createdAt: now }).insertedId;
  const u2 = db.users.insertOne({ email: 'coach1@example.com', name: 'Coach One', role: 'coach', createdAt: now }).insertedId;

  const v1 = db.videos.insertOne({ userId: u1, drill: 'sprint_30m', uploadedAt: now, storagePath: 'local://videos/sprint1.mp4', durationSec: 4.2, deviceMeta: { os: 'android', model: 'Pixel 7' } }).insertedId;

  db.assessments.insertOne({ userId: u1, videoId: v1, score: 83.5, createdAt: now, kpis: { accuracy: 0.92, latencyMs: 145, cheatScore: 0.03 } });
}

printjson({
  db: db.getName(),
  collections: db.getCollectionNames(),
  counts: {
    users: db.users.countDocuments(),
    videos: db.videos.countDocuments(),
    assessments: db.assessments.countDocuments(),
  },
});

