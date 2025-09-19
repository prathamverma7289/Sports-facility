# KRIDA AI - Sports Talent Assessment Platform

## Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB 6+
- npm or yarn

### 1. Backend Setup
```bash
# Install dependencies
npm install

# Start MongoDB (if not running)
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Initialize database
mongosh "mongodb://localhost:27017" --file "init_krida_ai.js" --quiet

# Start backend
npm run dev
```

### 2. Dashboard Setup
```bash
cd dashboard
npm install
npm run dev
```

### 3. Mobile App Setup
```bash
cd mobile
npm install
npx expo start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Core APIs
- `GET /api/users` - List users
- `POST /api/users` - Create user (requires auth)
- `GET /api/videos` - List videos
- `POST /api/videos` - Upload video (requires auth)
- `GET /api/assessments` - List assessments
- `POST /api/assessments` - Create assessment (requires auth)

### ML & Analytics
- `POST /api/ml/analyze` - Analyze video with ML
- `POST /api/scoring/score` - Real-time scoring
- `GET /api/scoring/criteria/:drill` - Get scoring criteria
- `POST /api/cheat-detection/analyze` - Cheat detection analysis
- `GET /api/analytics/stats` - Dashboard statistics

### Health
- `GET /health` - API health check
- `GET /health/db` - Database connectivity

## Environment Variables

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/krida_ai
PORT=4000
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

## Testing the API

### 1. Register a user
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test User","password":"password123","role":"athlete"}'
```

### 2. Login and get token
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 3. Test ML scoring
```bash
curl -X POST http://localhost:4000/api/scoring/score \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"drill":"sprint_30m","poses":[{"confidence":0.9}],"metadata":{}}'
```

## Access URLs
- **Backend API**: http://localhost:4000
- **Dashboard**: http://localhost:3000
- **Mobile App**: Scan QR code with Expo Go

## Project Structure
```
├── src/                    # Backend source
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Express middleware
│   └── app.js            # Main app file
├── dashboard/             # React admin dashboard
├── mobile/               # React Native mobile app
├── init_krida_ai.js     # Database initialization
└── package.json         # Backend dependencies
```

## Features Implemented
✅ User authentication (JWT)
✅ Video upload and processing
✅ ML scoring algorithms
✅ Cheat detection system
✅ Real-time analytics
✅ Admin dashboard
✅ Mobile app with camera
✅ Database with validation
✅ Rate limiting and security
✅ Comprehensive API documentation

## Next Steps
- Deploy to cloud (AWS/GCP/Azure)
- Add real ML models (TensorFlow.js)
- Implement push notifications
- Add more sports drills
- Set up CI/CD pipeline


