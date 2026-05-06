# 💊 Medicine Reminder Website - Complete MERN Project

A full-stack web application built with MERN (MongoDB, Express, React, Node.js) that helps users manage their medications and track their daily medicine intake.

## 📋 Quick Navigation

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Running the App](#running-the-application)
- [API Documentation](#api-endpoints)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Viva Questions](#viva-questions--answers)
- [Future Enhancements](#future-enhancements)

---

## ✨ Features

### 1. User Authentication
- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes
- ✅ User profile management

### 2. Medicine Management (CRUD)
- ✅ Add medicines with detailed information
- ✅ Edit existing medicines
- ✅ Delete medicines
- ✅ View all medicines
- ✅ Status tracking (Active, Inactive, Completed)

### 3. Daily Tracking
- ✅ Mark medicines as Taken/Missed/Skipped
- ✅ View today's medicines
- ✅ Track historical data
- ✅ Filter tracking by date range

### 4. Search & Filter
- ✅ Search medicines by name
- ✅ Filter by status
- ✅ Filter by timing
- ✅ Combined filter functionality

### 5. Dashboard
- ✅ Welcome message
- ✅ Statistics cards (total, active, taken today, missed)
- ✅ Quick medicine overview
- ✅ Easy navigation

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 18, React Router DOM 6, Axios, CSS3, Vite |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose |
| **Authentication** | JWT, bcryptjs |
| **Tools** | Nodemon, dotenv, CORS |

---

## 🚀 Installation

### Prerequisites
- Node.js v14+ installed
- MongoDB running locally or connection string ready
- npm or yarn package manager

### Step 1: Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
MONGO_URI=mongodb://localhost:27017/medicine-reminder
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

### Step 2: Frontend Setup

```bash
cd frontend
npm install
```

Frontend is configured to proxy to `http://localhost:5000` via Vite.

---

## ▶️ Running the Application

### Terminal 1 - Start Backend
```bash
cd backend
npm run dev
```
✅ Backend runs on: `http://localhost:5000`

### Terminal 2 - Start Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend runs on: `http://localhost:3000`

### Open Browser
```
http://localhost:3000
```

---

## 📖 Usage Guide

### Register
1. Click "Get Started"
2. Fill in Name, Email, Password
3. Password must be minimum 6 characters
4. Click "Register"

### Login
1. Enter Email and Password
2. Click "Login"
3. Redirected to Dashboard

### Add Medicine
1. Click "Add New Medicine"
2. Fill required fields:
   - Medicine Name
   - Dosage
   - Timing (Morning/Afternoon/Night)
   - Frequency (Daily/Alternate Days/Weekly)
   - Start Date
3. Optional: End Date, Notes
4. Click "Add Medicine"

### Track Medicine
1. On Dashboard or Medicine List
2. Click "Track" button on medicine card
3. Select: Taken / Missed / Skipped
4. Record is saved

### Search & Filter
1. Use search box to find medicines by name
2. Use status filter: All/Active/Inactive/Completed
3. Use timing filter: All timings/Morning/Afternoon/Night
4. Filters combine together

---

## 🔌 API Endpoints

### Auth Routes
```
POST   /api/auth/register        - Register user
POST   /api/auth/login           - Login user
GET    /api/auth/me              - Get current user (Protected)
```

### Medicine Routes (All Protected)
```
GET    /api/medicines            - Get all user medicines
GET    /api/medicines/:id        - Get specific medicine
POST   /api/medicines            - Create new medicine
PUT    /api/medicines/:id        - Update medicine
DELETE /api/medicines/:id        - Delete medicine
GET    /api/medicines/search     - Search by name
GET    /api/medicines/filter     - Filter medicines
```

### Tracking Routes (All Protected)
```
POST   /api/tracking             - Record intake
GET    /api/tracking/history     - Get history
GET    /api/tracking/today       - Get today's tracking
```

---

## 💾 Database Schema

### User Schema
```javascript
{
  name: String,           // User's full name
  email: String,          // Unique email
  password: String,       // Hashed password
  createdAt: Date         // Account creation date
}
```

### Medicine Schema
```javascript
{
  userId: ObjectId,       // Reference to User
  medicineName: String,   // e.g., "Aspirin"
  dosage: String,         // e.g., "500mg"
  timing: String,         // Morning/Afternoon/Night
  frequency: String,      // Daily/Alternate Days/Weekly
  startDate: Date,        // When to start
  endDate: Date,          // When to stop (optional)
  notes: String,          // Additional instructions
  status: String,         // Active/Inactive/Completed
  createdAt: Date
}
```

### Tracking Schema
```javascript
{
  medicineId: ObjectId,   // Reference to Medicine
  userId: ObjectId,       // Reference to User
  date: Date,             // Date of tracking
  takenStatus: String,    // Taken/Missed/Skipped
  createdAt: Date
}
```

---

## 📁 Project Structure

```
medicine-reminder-app/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── medicineController.js # Medicine CRUD
│   │   └── trackingController.js # Tracking logic
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Medicine.js          # Medicine model
│   │   └── Tracking.js          # Tracking model
│   ├── routes/
│   │   ├── auth.js              # Auth routes
│   │   ├── medicine.js          # Medicine routes
│   │   └── tracking.js          # Tracking routes
│   ├── middleware/
│   │   └── auth.js              # JWT verification
│   ├── server.js                # Main server file
│   ├── .env                     # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── MedicineCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MedicineForm.jsx
│   │   │   ├── MedicineList.jsx
│   │   │   ├── TrackingHistory.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   ├── navbar.css
│   │   │   ├── auth.css
│   │   │   ├── pages.css
│   │   │   ├── dashboard.css
│   │   │   ├── medicine-form.css
│   │   │   ├── medicine-card.css
│   │   │   ├── medicine-list.css
│   │   │   ├── tracking.css
│   │   │   ├── profile.css
│   │   │   └── not-found.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🤔 Viva Questions & Answers

### Q1: What is MERN Stack?
**A:** MERN = MongoDB + Express + React + Node.js. It's a JavaScript-based full-stack for building web applications.

### Q2: How does JWT authentication work?
**A:** 
1. User logs in with credentials
2. Server creates JWT token with user ID
3. Token is sent to client
4. Client stores token in localStorage
5. Token sent with every API request
6. Server verifies token before processing

### Q3: Why use bcryptjs for passwords?
**A:** bcryptjs provides one-way hashing with salt rounds, making passwords secure and impossible to decrypt even if database is compromised.

### Q4: How is user data protected?
**A:**
- Every medicine has userId field
- API queries filter by logged-in user's ID
- Protected routes check authentication
- Prevents unauthorized data access

### Q5: What is Context API?
**A:** Built-in React feature for global state management. Used here to store authentication data without prop drilling.

### Q6: How does axios interceptor work?
**A:** Automatically adds JWT token to request headers before sending, ensuring token is included in all API calls.

### Q7: What is Mongoose?
**A:** MongoDB Object Data Modeling library that provides schema validation and methods for database operations.

### Q8: How to deploy this app?
**A:** 
- Backend: Deploy to Heroku, Railway, or AWS
- Frontend: Deploy to Vercel, Netlify
- Database: Use MongoDB Atlas (Cloud)

### Q9: What is CORS?
**A:** Cross-Origin Resource Sharing - allows frontend (localhost:3000) to communicate with backend (localhost:5000).

### Q10: How does protected route work?
**A:** Checks if user is authenticated. If not, redirects to login. If yes, displays component.

---

## 🚀 Future Enhancements

### High Priority
- 📧 Email reminder notifications
- 🔔 Push notifications for reminders
- 👨‍⚕️ Doctor information and prescription storage
- 💊 Refill reminders and inventory tracking

### Medium Priority
- 🌙 Dark mode toggle
- 📊 Progress charts and statistics
- 🖼️ Medicine image upload
- 📅 Calendar view for scheduling
- 👨‍👩‍👧 Family account sharing

### Low Priority
- 📱 Mobile app (React Native)
- 🏥 Integration with health apps
- 🤖 AI-based recommendations
- 📊 Advanced health analytics

---

## 🎓 Key Concepts Learned

1. Full-stack development workflow
2. Authentication & authorization implementation
3. RESTful API design and development
4. Database schema design and relationships
5. Frontend-backend communication
6. React hooks and Context API
7. Responsive UI design
8. Error handling and validation
9. Security best practices
10. Deployment strategies

---

## 📝 Sample Test Data

```
Email: demo@example.com
Password: Demo@123

Medicine: Aspirin
Dosage: 500mg
Timing: Morning
Frequency: Daily
```

---

## ✅ Checklist for Submission

- [ ] Backend server runs without errors
- [ ] Frontend loads properly
- [ ] User can register and login
- [ ] Can add, edit, delete medicines
- [ ] Can track daily medicine intake
- [ ] Search and filter work correctly
- [ ] Dashboard shows correct statistics
- [ ] Responsive design works on mobile
- [ ] No console errors
- [ ] Documentation is complete

---

## 🐛 Common Issues & Solutions

**MongoDB Connection Error**
→ Ensure MongoDB is running and MONGO_URI is correct

**Port Already in Use**
→ Kill process or change PORT in .env

**CORS Error**
→ Check if backend is running and CORS is enabled

**Login Not Working**
→ Verify credentials and JWT_SECRET in .env

---

## 📞 Support

For questions or issues:
1. Check error messages in browser console
2. Review server logs in backend terminal
3. Verify all dependencies are installed
4. Ensure MongoDB is running

---

## 📄 License

ISC - Open Source Project

---

**Version:** 1.0.0  
**Last Updated:** May 2024  
**Status:** ✅ Production Ready

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
medicine-reminder-app/
├── backend/
│   ├── models/
│   │   └── Medicine.js
│   ├── routes/
│   │   └── medicines.js
│   ├── controllers/
│   │   └── medicineController.js
│   ├── package.json
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MedicineForm.jsx
│   │   │   └── MedicineList.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create/Update `.env` file:
```
MONGO_URI=mongodb://localhost:27017/medicine-reminder-app
PORT=5000
NODE_ENV=development
```

4. Start the backend:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Medicines
- `GET /api/medicines` - Get all medicines (supports query filter: isActive)
- `GET /api/medicines/:id` - Get a specific medicine
- `POST /api/medicines` - Create a new medicine
- `PUT /api/medicines/:id` - Update a medicine
- `DELETE /api/medicines/:id` - Delete a medicine
- `GET /api/health` - Health check

## Medicine Fields

- **medicineName**: Name of the medicine (required)
- **dosage**: Amount and unit (e.g., 500mg) (required)
- **fremedicines using the form on the left
4. Manage your medicines by:
   - Filtering by active/inactive status
   - Setting reminder times
   - Adding start and end dates
   - Including important notes
   - Editing or deleting medicines

## Features to Enhance

- User authentication & separate medicine lists per user
- Push notifications for medicine reminders
- SMS/Email reminders
- Medicine interaction warnings
- Refill reminders based on dosage
- Medicine history and adherence tracking
- Doctor/prescription information
- Integration with calendar apps
- Mobile app version
- Barcode scanning for medicine
   - Editing or deleting books
  Reminder times are set locally; a notification service would be needed for actual push notification

## Features to Enhance

- User authentication & separate reading lists
- Book search by title/author
- Reading progress tracking
- Export reading list as PDF
- Social features (share reviews, follow friends)
- Goodreads API integration
- Reading statistics and analytics

## Notes

- Make sure MongoDB is running before starting the backend
- The frontend automatically proxies API calls to the backend (configured in vite.config.js)
- Default cover image is a placeholder - replace with actual book covers

## License

ISC
