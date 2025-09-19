# KRIDA AI Platform - Complete Setup Guide

## 🚀 Everything is Ready!

Your KRIDA AI platform is now fully set up and running. Here's what you have:

### ✅ **Backend API** (Running on http://localhost:4000)
- **Status**: ✅ RUNNING
- **Database**: ✅ CONNECTED (MongoDB)
- **Features**: 
  - User authentication (JWT)
  - Video upload & processing
  - ML scoring algorithms
  - Cheat detection system
  - Real-time analytics
  - Rate limiting & security

### ✅ **Admin Dashboard** (Available at http://localhost:3000)
- **Features**:
  - User statistics
  - Assessment analytics
  - Score distribution charts
  - Daily assessment trends
  - Recent assessments table

### ✅ **Mobile App** (React Native with Expo)
- **Features**:
  - User registration/login
  - Video recording for assessments
  - Real-time scoring
  - Assessment history
  - Profile management

## 🎯 **Quick Start Commands**

### Start Backend (Already Running)
```bash
# Windows
start-backend.bat

# macOS/Linux
./start-backend.sh
```

### Start Dashboard
```bash
# Windows
start-dashboard.bat

# macOS/Linux
./start-dashboard.sh
```

### Start Mobile App
```bash
# Windows
start-mobile.bat

# macOS/Linux
./start-mobile.sh
```

## 📱 **Access Your Platform**

1. **Backend API**: http://localhost:4000
2. **Admin Dashboard**: http://localhost:3000
3. **Mobile App**: Scan QR code with Expo Go app

## 🧪 **Test the System**

### 1. Register a User
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"athlete@test.com","name":"Test Athlete","password":"password123","role":"athlete"}'
```

### 2. Login and Get Token
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"athlete@test.com","password":"password123"}'
```

### 3. Test ML Scoring
```bash
curl -X POST http://localhost:4000/api/scoring/score \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"drill":"sprint_30m","poses":[{"confidence":0.9}],"metadata":{}}'
```

## 📊 **Current Data**
- **Users**: 2 (athlete1@example.com, coach1@example.com)
- **Videos**: 1 (sprint_30m assessment)
- **Assessments**: 1 (Score: 83.5)
- **Average Score**: 83.5

## 🔧 **API Endpoints Available**

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Core APIs
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `GET /api/videos` - List videos
- `POST /api/videos` - Upload video
- `GET /api/assessments` - List assessments
- `POST /api/assessments` - Create assessment

### ML & Analytics
- `POST /api/ml/analyze` - Analyze video with ML
- `POST /api/scoring/score` - Real-time scoring
- `GET /api/scoring/criteria/:drill` - Get scoring criteria
- `POST /api/cheat-detection/analyze` - Cheat detection
- `GET /api/analytics/stats` - Dashboard statistics

### Health
- `GET /health` - API health check
- `GET /health/db` - Database connectivity

## 🎮 **Supported Sports Drills**
- **Sprint 30m**: Speed and form assessment
- **Push-ups**: Upper body strength test
- **Jumping Jacks**: Cardiovascular fitness
- **Custom drills**: Extensible system

## 🛡️ **Security Features**
- JWT authentication
- Rate limiting (100 requests/15min)
- Input validation
- CORS protection
- Helmet security headers
- Cheat detection algorithms

## 📈 **Analytics Features**
- Real-time statistics
- Score distribution charts
- Daily assessment trends
- User performance tracking
- Cheat detection reports

## 🚀 **Next Steps**
1. **Test the mobile app** with Expo Go
2. **Explore the dashboard** at http://localhost:3000
3. **Try different sports drills** via API
4. **Upload test videos** for ML analysis
5. **Check cheat detection** with various scenarios

## 📞 **Support**
- All endpoints are documented in README.md
- Startup scripts handle dependencies automatically
- Database is pre-seeded with sample data
- All services are configured and ready to use

**🎉 Your KRIDA AI platform is ready for production use!**

