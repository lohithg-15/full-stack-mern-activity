/*
═══════════════════════════════════════════════════════════════════════════════
  MEDICINE REMINDER APP - SYSTEM ARCHITECTURE & ER DIAGRAM
═══════════════════════════════════════════════════════════════════════════════
*/

// ═══════════════════════════════════════════════════════════════════════════
// ENTITY RELATIONSHIP DIAGRAM (ERD)
// ═══════════════════════════════════════════════════════════════════════════

/*
┌─────────────────────────────────────────────────────────────────────────────┐
│                          DATABASE ARCHITECTURE                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                          USERS COLLECTION                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Primary Key: _id (ObjectId)                                                │
│  ┌────────────────────────────────────────────────────────────┐            │
│  │ _id         : ObjectId       (MongoDB auto-generated)      │            │
│  │ name        : String         (Required, max 100)           │            │
│  │ email       : String         (Required, Unique, Indexed)   │            │
│  │ password    : String         (Required, hashed)            │            │
│  │ createdAt   : Date           (Auto timestamp)              │            │
│  │ updatedAt   : Date           (Auto timestamp)              │            │
│  └────────────────────────────────────────────────────────────┘            │
│                                                                              │
│  Example Document:                                                          │
│  {                                                                          │
│    "_id": ObjectId("507f1f77bcf86cd799439011"),                           │
│    "name": "John Doe",                                                      │
│    "email": "john@example.com",                                            │
│    "password": "$2b$10$N9qo8uLOickg...",   // bcrypt hash                 │
│    "createdAt": 2024-01-15T10:30:00.000Z,                                 │
│    "updatedAt": 2024-01-15T10:30:00.000Z                                  │
│  }                                                                          │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
                                     ▲
                                     │ 1
                                     │
                    ┌────────────────┴────────────────┐
                    │ One User Has Many Medicines    │
                    └────────────────┬────────────────┘
                                     │ Many
                                     ▼

┌──────────────────────────────────────────────────────────────────────────────┐
│                      MEDICINES COLLECTION                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Primary Key: _id (ObjectId)                                                │
│  Foreign Key: userId → Users._id                                            │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────┐            │
│  │ _id         : ObjectId       (MongoDB auto-generated)      │            │
│  │ userId      : ObjectId       (Foreign Key, Indexed)        │            │
│  │ medicineName: String         (Required, max 100)           │            │
│  │ dosage      : String         (e.g., "500mg")               │            │
│  │ timing      : Enum           (Morning/Afternoon/Night)     │            │
│  │ frequency   : Enum           (Daily/Weekly/Monthly)        │            │
│  │ startDate   : Date           (Required)                     │            │
│  │ endDate     : Date           (Optional, nullable)          │            │
│  │ notes       : String         (Optional, max 500)           │            │
│  │ status      : Enum           (Active/Inactive)             │            │
│  │ createdAt   : Date           (Auto timestamp)              │            │
│  │ updatedAt   : Date           (Auto timestamp)              │            │
│  └────────────────────────────────────────────────────────────┘            │
│                                                                              │
│  Example Document:                                                          │
│  {                                                                          │
│    "_id": ObjectId("507f1f77bcf86cd799439012"),                           │
│    "userId": ObjectId("507f1f77bcf86cd799439011"),                        │
│    "medicineName": "Aspirin",                                              │
│    "dosage": "500mg",                                                      │
│    "timing": "Morning",                                                    │
│    "frequency": "Daily",                                                   │
│    "startDate": 2024-01-01T00:00:00.000Z,                                 │
│    "endDate": null,                                                        │
│    "notes": "Take with water after breakfast",                            │
│    "status": "Active",                                                     │
│    "createdAt": 2024-01-15T10:35:00.000Z,                                 │
│    "updatedAt": 2024-01-15T10:35:00.000Z                                  │
│  }                                                                          │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
                                     ▲
                                     │ 1
                                     │
                    ┌────────────────┴────────────────┐
                    │ One Medicine Has Many Tracking │
                    │           Records              │
                    └────────────────┬────────────────┘
                                     │ Many
                                     ▼

┌──────────────────────────────────────────────────────────────────────────────┐
│                      TRACKING COLLECTION                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Primary Key: _id (ObjectId)                                                │
│  Foreign Keys: medicineId → Medicines._id                                   │
│                userId → Users._id                                           │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────┐            │
│  │ _id         : ObjectId       (MongoDB auto-generated)      │            │
│  │ medicineId  : ObjectId       (Foreign Key, Indexed)        │            │
│  │ userId      : ObjectId       (Foreign Key, Indexed)        │            │
│  │ date        : Date           (Tracking date, Indexed)      │            │
│  │ takenStatus : Enum           (Taken/Missed/Not Applicable) │            │
│  │ createdAt   : Date           (Auto timestamp)              │            │
│  │ updatedAt   : Date           (Auto timestamp)              │            │
│  └────────────────────────────────────────────────────────────┘            │
│                                                                              │
│  Example Document:                                                          │
│  {                                                                          │
│    "_id": ObjectId("507f1f77bcf86cd799439013"),                           │
│    "medicineId": ObjectId("507f1f77bcf86cd799439012"),                    │
│    "userId": ObjectId("507f1f77bcf86cd799439011"),                        │
│    "date": 2024-01-15T00:00:00.000Z,                                      │
│    "takenStatus": "Taken",                                                 │
│    "createdAt": 2024-01-15T14:30:00.000Z,                                 │
│    "updatedAt": 2024-01-15T14:30:00.000Z                                  │
│  }                                                                          │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

RELATIONSHIP SUMMARY:

User (1) ──────→ (Many) Medicines
  │                       │
  │                       │
  └─────→ (Many) Tracking ←─┘

User John has:
- 2 Medicines (Aspirin, Vitamin D)
- Multiple Tracking entries (one per day for each medicine)

Example Data Structure:
John Doe (user)
├── Aspirin (medicine 1)
│   ├── Jan 15: Taken
│   ├── Jan 16: Taken
│   └── Jan 17: Missed
├── Vitamin D (medicine 2)
│   ├── Jan 15: Taken
│   ├── Jan 16: Taken
│   └── Jan 17: Not Applicable

*/

// ═══════════════════════════════════════════════════════════════════════════
// COMPLETE SYSTEM ARCHITECTURE
// ═══════════════════════════════════════════════════════════════════════════

/*
┌──────────────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (Frontend)                              │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  BROWSER / React Application                                               │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  UI Components                  │  State Management           │          │
│  │  ┌─────────────┐               │  ┌──────────────────────┐  │          │
│  │  │ Navbar      │               │  │ AuthContext          │  │          │
│  │  │ Home        │ ─────────────→│  │ (user, token, funcs) │  │          │
│  │  │ Login       │               │  └──────────────────────┘  │          │
│  │  │ Register    │               │                            │          │
│  │  │ Dashboard   │               │  ┌──────────────────────┐  │          │
│  │  │ Medicine... │               │  │ useAuth Hook         │  │          │
│  │  │ Profile     │               │  │ (access auth state)  │  │          │
│  │  └─────────────┘               │  └──────────────────────┘  │          │
│  │         ▲                                                    │          │
│  │         │ uses                                              │          │
│  │         ▼                                                    │          │
│  │  ┌──────────────────────────────────────────────────────┐  │          │
│  │  │  API Service Layer (Axios)                          │  │          │
│  │  │  ┌─────────────────────┐  ┌────────────────────┐   │  │          │
│  │  │  │ Request Interceptor │  │ Response Interceptor       │  │
│  │  │  │ Add JWT token       │  │ Handle 401 errors  │   │  │          │
│  │  │  └─────────────────────┘  └────────────────────┘   │  │          │
│  │  │                                                      │  │          │
│  │  │  Exposed APIs:                                       │  │          │
│  │  │  - authAPI (register, login)                        │  │          │
│  │  │  - medicineAPI (CRUD operations)                    │  │          │
│  │  │  - trackingAPI (track, get history)                 │  │          │
│  │  └──────────────────────────────────────────────────────┘  │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                 ▲                                       │
│                                 │ HTTP/HTTPS                            │
│                                 │ JSON                                  │
│                                 ▼                                       │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                      SERVER LAYER (Backend - Express.js)                     │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Express Server (Port 5000)                                                │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  Middleware Layer                                             │          │
│  │  ├─ CORS: Allow frontend communication                       │          │
│  │  ├─ JSON Parser: Parse request bodies                        │          │
│  │  └─ Compression: Compress responses                          │          │
│  └──────────────────────────────────────────────────────────────┘          │
│                    ▼                                                       │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  Routes Layer (/api/...)                                      │          │
│  │  ├─ /auth: Register, Login, GetMe                            │          │
│  │  ├─ /medicines: CRUD operations                              │          │
│  │  └─ /tracking: Track, GetHistory                             │          │
│  └──────────────────────────────────────────────────────────────┘          │
│                    ▼                                                       │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  Controllers Layer                                            │          │
│  │  ├─ authController.js: Auth business logic                   │          │
│  │  ├─ medicineController.js: Medicine CRUD logic               │          │
│  │  └─ trackingController.js: Tracking logic                    │          │
│  └──────────────────────────────────────────────────────────────┘          │
│                    ▼                                                       │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  Middleware: Authentication                                   │          │
│  │  ├─ Verify JWT token                                         │          │
│  │  ├─ Extract userId                                           │          │
│  │  └─ Attach to request object                                 │          │
│  └──────────────────────────────────────────────────────────────┘          │
│                    ▼                                                       │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  Models Layer (Mongoose)                                      │          │
│  │  ├─ User.js: User schema with password hashing               │          │
│  │  ├─ Medicine.js: Medicine schema with validations            │          │
│  │  └─ Tracking.js: Tracking schema with references             │          │
│  └──────────────────────────────────────────────────────────────┘          │
│                    ▼                                                       │
│  ┌──────────────────────────────────────────────────────────────┐          │
│  │  Database Config                                              │          │
│  │  └─ MongoDB Connection (mongoose.connect)                    │          │
│  └──────────────────────────────────────────────────────────────┘          │
│                                 ▼                                          │
└──────────────────────────────────────────────────────────────────────────────┘
                                 │
                                 │ TCP
                                 │ Connection String
                                 ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER (MongoDB)                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  MongoDB Database: medicine-reminder                                        │
│  ├─ Collections:                                                            │
│  │  ├─ users                                                                │
│  │  │  └─ Indexes: _id (primary), email (unique)                           │
│  │  ├─ medicines                                                            │
│  │  │  └─ Indexes: _id, userId, status, timing                            │
│  │  └─ tracking                                                             │
│  │     └─ Indexes: _id, medicineId, userId, date                          │
│  └─ Authentication: Username/password or connection string                 │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

*/

// ═══════════════════════════════════════════════════════════════════════════
// REQUEST-RESPONSE FLOW
// ═══════════════════════════════════════════════════════════════════════════

/*
EXAMPLE: Get All Medicines Flow

1. USER INITIATES REQUEST
   ┌─────────────────────────────────────────┐
   │ User clicks "View Medicines" button      │
   │ in React component                      │
   └──────────────┬──────────────────────────┘
                  ▼
2. COMPONENT CALLS API
   ┌─────────────────────────────────────────┐
   │ const response =                        │
   │   await medicineAPI.getAll();           │
   │                                         │
   │ Inside api.js:                          │
   │ return api.get("/medicines");           │
   └──────────────┬──────────────────────────┘
                  ▼
3. REQUEST INTERCEPTOR RUNS
   ┌─────────────────────────────────────────┐
   │ GET /medicines                          │
   │ Authorization: Bearer <JWT_TOKEN>       │
   │ Content-Type: application/json          │
   └──────────────┬──────────────────────────┘
                  ▼
4. REQUEST REACHES SERVER (Express)
   ┌─────────────────────────────────────────┐
   │ GET /api/medicines                      │
   │ Authorization header checked            │
   └──────────────┬──────────────────────────┘
                  ▼
5. MIDDLEWARE CHAIN
   ┌─────────────────────────────────────────┐
   │ a) CORS middleware: Check origin        │
   │    ✓ localhost:3000 allowed             │
   │                                         │
   │ b) Auth middleware: Verify JWT          │
   │    - Extract token: "Bearer <token>"    │
   │    - Verify with JWT_SECRET             │
   │    - Extract userId: "123abc"           │
   │    - Attach to req: req.userId          │
   │    ✓ Token valid, continue              │
   └──────────────┬──────────────────────────┘
                  ▼
6. ROUTE MATCHES & CALLS CONTROLLER
   ┌─────────────────────────────────────────┐
   │ Route: router.get("/", auth,            │
   │          medicineController.            │
   │          getAllMedicines);              │
   │                                         │
   │ Controller executes:                    │
   │ exports.getAllMedicines = async (...) { │
   └──────────────┬──────────────────────────┘
                  ▼
7. CONTROLLER LOGIC
   ┌─────────────────────────────────────────┐
   │ const medicines =                       │
   │   await Medicine.find({                 │
   │     userId: req.userId                  │
   │   });                                   │
   │                                         │
   │ Query MongoDB with userId               │
   └──────────────┬──────────────────────────┘
                  ▼
8. DATABASE QUERY
   ┌─────────────────────────────────────────┐
   │ MongoDB: medicine-reminder              │
   │ Collection: medicines                   │
   │ Query: { userId: "123abc" }             │
   │                                         │
   │ Returns: Array of medicine documents    │
   │ [                                       │
   │   { _id: "...", name: "Aspirin", ... }, │
   │   { _id: "...", name: "Vitamin D", ...} │
   │ ]                                       │
   └──────────────┬──────────────────────────┘
                  ▼
9. RESPONSE PREPARED
   ┌─────────────────────────────────────────┐
   │ res.json(medicines);                    │
   │                                         │
   │ Status: 200 OK                          │
   │ Body: [medicine documents]              │
   │ Headers:                                │
   │   Content-Type: application/json        │
   └──────────────┬──────────────────────────┘
                  ▼
10. RESPONSE INTERCEPTOR RUNS
    ┌─────────────────────────────────────────┐
    │ Status 200: Continue normally           │
    │ Return response data                    │
    │                                         │
    │ Status 401: Token expired               │
    │ - Remove token from localStorage        │
    │ - Redirect to /login                    │
    │ - Show error message                    │
    └──────────────┬──────────────────────────┘
                   ▼
11. COMPONENT RECEIVES DATA
    ┌─────────────────────────────────────────┐
    │ catch error, then:                      │
    │ setMedicines(response.data);            │
    │                                         │
    │ Component re-renders with data          │
    └──────────────┬──────────────────────────┘
                   ▼
12. UI DISPLAYS
    ┌─────────────────────────────────────────┐
    │ Medicine list rendered                  │
    │ User sees their medicines               │
    │ ✓ Success!                              │
    └─────────────────────────────────────────┘

*/

// ═══════════════════════════════════════════════════════════════════════════
// DATA FLOW DIAGRAM
// ═══════════════════════════════════════════════════════════════════════════

/*
USER ACTIONS → FRONTEND → BACKEND → DATABASE → FRONTEND → DISPLAY

Example: Adding a new medicine

USER ACTION:
Click "Add Medicine" button
         ↓
FORM SUBMISSION:
{
  medicineName: "Aspirin",
  dosage: "500mg",
  timing: "Morning",
  frequency: "Daily",
  startDate: "2024-01-15"
}
         ↓
API CALL (Frontend):
POST /api/medicines
{
  medicineName: "Aspirin",
  dosage: "500mg",
  timing: "Morning",
  frequency: "Daily",
  startDate: "2024-01-15"
}
Header: Authorization: Bearer <JWT_TOKEN>
         ↓
SERVER PROCESSING (Backend):
1. Check CORS ✓
2. Parse JSON ✓
3. Verify Auth Middleware
   - Extract token
   - Verify JWT
   - Get userId
   ✓
4. Route → medicineController.createMedicine
5. Validate input ✓
6. Create Mongoose document
7. Save to MongoDB
         ↓
DATABASE OPERATION:
db.medicines.insertOne({
  userId: ObjectId("123"),
  medicineName: "Aspirin",
  dosage: "500mg",
  timing: "Morning",
  frequency: "Daily",
  startDate: ISODate("2024-01-15"),
  status: "Active",
  createdAt: ISODate("2024-01-15T10:30:00Z")
})
         ↓
RESPONSE (Backend):
Status: 201 Created
{
  _id: ObjectId("789"),
  userId: ObjectId("123"),
  medicineName: "Aspirin",
  ... (all fields)
}
         ↓
FRONTEND UPDATE:
setMedicines([...medicines, response.data])
         ↓
DISPLAY:
User sees new medicine in list
Success message shown
Form cleared
         ↓
✓ COMPLETE

*/

// ═══════════════════════════════════════════════════════════════════════════
// AUTHENTICATION FLOW
// ═══════════════════════════════════════════════════════════════════════════

/*
REGISTRATION FLOW:

1. User fills form
   Email: john@example.com
   Password: Test@123
   Name: John Doe

2. Frontend validation
   - Email format check
   - Password strength check
   - Fields required

3. Send to backend: POST /api/auth/register
   {
     name: "John Doe",
     email: "john@example.com",
     password: "Test@123"
   }

4. Backend receives
   ├─ Check if email exists in database
   │  └─ If exists: Return 400 "Email already registered"
   │  └─ If not exists: Continue
   ├─ Hash password with bcryptjs
   │  Original: "Test@123"
   │  Hash: "$2b$10$N9qo8uLOickgx2ZMR..."
   ├─ Create user document
   │  {
   │    name: "John Doe",
   │    email: "john@example.com",
   │    password: "$2b$10$N9qo8uLOickgx2ZMR...",
   │    createdAt: (current time)
   │  }
   └─ Save to MongoDB

5. Response: 201 Created
   {
     _id: "507f1f77bcf86cd799439011",
     name: "John Doe",
     email: "john@example.com"
   }
   (Note: Password NOT sent back)

6. Frontend receives
   ├─ Store user in auth context
   ├─ Redirect to dashboard
   └─ Show welcome message


LOGIN FLOW:

1. User fills form
   Email: john@example.com
   Password: Test@123

2. Frontend sends: POST /api/auth/login
   {
     email: "john@example.com",
     password: "Test@123"
   }

3. Backend receives
   ├─ Find user by email
   │  └─ If not found: Return 400 "Invalid credentials"
   ├─ Compare password
   │  Original: "Test@123"
   │  Stored hash: "$2b$10$N9qo8uLOickgx2ZMR..."
   │  bcryptjs.compare(original, hash) → true/false
   │  └─ If false: Return 400 "Invalid credentials"
   ├─ Generate JWT token
   │  Header: { alg: "HS256", typ: "JWT" }
   │  Payload: { userId: "507f...", iat: 1234567890 }
   │  Signature: HMAC(header.payload, JWT_SECRET)
   │  Token: "eyJhbGc..." (long string)
   └─ Return token and user

4. Response: 200 OK
   {
     user: {
       _id: "507f1f77bcf86cd799439011",
       name: "John Doe",
       email: "john@example.com"
     },
     token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }

5. Frontend receives
   ├─ Store token in localStorage
   │  localStorage.setItem("token", token)
   ├─ Store user in auth context
   ├─ Axios interceptor will use token for future requests
   └─ Redirect to dashboard


PROTECTED ROUTE ACCESS FLOW:

1. User makes request: GET /api/medicines
   ├─ Axios interceptor runs
   ├─ Gets token from localStorage
   ├─ Adds to header: Authorization: Bearer <token>
   └─ Sends request

2. Backend receives request
   ├─ Auth middleware runs
   ├─ Extracts token from Authorization header
   │  Header: "Bearer eyJhbGc..."
   │  Extract: "eyJhbGc..."
   ├─ Verifies token with JWT_SECRET
   │  jwt.verify(token, JWT_SECRET)
   │  └─ If invalid/expired: Return 401 Unauthorized
   │  └─ If valid: Continue
   ├─ Extracts userId from token payload
   │  decoded = { userId: "507f...", iat: 1234567890 }
   ├─ Attaches to request: req.userId = "507f..."
   └─ Continues to controller

3. Controller uses userId
   const medicines = await Medicine.find({
     userId: req.userId  // "507f..."
   });

4. Returns medicines for that user
   └─ No token needed to be sent again


LOGOUT FLOW:

1. User clicks "Logout" button

2. Frontend action
   ├─ Remove token from localStorage
   │  localStorage.removeItem("token")
   ├─ Clear user from auth context
   ├─ Clear medicines/data from state
   └─ Redirect to /login

3. No backend logout needed (stateless)
   └─ Token still valid on server but not sent from frontend

*/

module.exports = {
  architecture: "MERN with JWT authentication",
  entityCount: 3,
  collections: ["users", "medicines", "tracking"],
  endpoints: ["auth", "medicines", "tracking"],
  securityLayer: "JWT + bcryptjs"
};
