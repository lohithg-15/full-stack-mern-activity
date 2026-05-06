# Medicine Reminder - Production Deployment Guide

## Quick Start

### Backend Setup
```bash
cd backend
npm install
# Configure .env file with your MongoDB URI and JWT secret
npm run dev  # Development
npm start    # Production
```

### Frontend Setup
```bash
cd frontend
npm install
# Configure .env file if needed (or use defaults)
npm run dev    # Development
npm run build  # Build for production
```

## Environment Configuration

### Backend (.env)
```
MONGO_URI=mongodb://your-database-url
PORT=5000
JWT_SECRET=your-very-secure-random-secret-key
NODE_ENV=production
CORS_ORIGIN=http://your-frontend-url
```

### Frontend (.env)
```
VITE_API_URL=http://your-backend-url/api
```

## Features
✅ User Authentication (JWT-based)
✅ Medicine Management (CRUD operations)
✅ Daily Medicine Tracking
✅ Tracking History & Analytics
✅ Search & Filter Functionality
✅ Responsive Design
✅ Professional UI/UX

## Tech Stack
- **Frontend**: React 18, Vite, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs for password hashing

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Medicines
- `GET /api/medicines` - Get all medicines
- `POST /api/medicines` - Create medicine
- `GET /api/medicines/:id` - Get medicine by ID
- `PUT /api/medicines/:id` - Update medicine
- `DELETE /api/medicines/:id` - Delete medicine
- `GET /api/medicines/search?query=` - Search medicines
- `GET /api/medicines/filter?status=` - Filter medicines

### Tracking
- `POST /api/tracking` - Track medicine intake
- `GET /api/tracking/today` - Get today's tracking
- `GET /api/tracking/history` - Get tracking history

## Production Checklist
- [ ] Change JWT_SECRET to a secure random key
- [ ] Update MongoDB URI to production database
- [ ] Set NODE_ENV=production
- [ ] Configure CORS_ORIGIN for frontend URL
- [ ] Enable HTTPS for all connections
- [ ] Set up proper error logging
- [ ] Configure database backups
- [ ] Test all API endpoints
- [ ] Performance test under load
- [ ] Security audit

## Support
For issues or questions, refer to README.md
