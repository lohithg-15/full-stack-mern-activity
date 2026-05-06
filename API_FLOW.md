/*
═══════════════════════════════════════════════════════════════════════════════
  MEDICINE REMINDER APP - COMPLETE API FLOW & ENDPOINT DOCUMENTATION
═══════════════════════════════════════════════════════════════════════════════
*/

// ═══════════════════════════════════════════════════════════════════════════
// API ENDPOINTS COMPLETE REFERENCE
// ═══════════════════════════════════════════════════════════════════════════

/*
BASE URL: http://localhost:5000/api
PRODUCTION: https://yourdomain.com/api

═══════════════════════════════════════════════════════════════════════════════
  AUTHENTICATION ENDPOINTS (/api/auth)
═══════════════════════════════════════════════════════════════════════════════

1. REGISTER NEW USER
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: POST /api/auth/register                                   │
   │ Public: YES (No authentication required)                            │
   │ Purpose: Create new user account                                    │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   POST /api/auth/register
   Content-Type: application/json
   
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "SecurePass@123"
   }
   
   VALIDATION:
   ✓ name: Required, string, 1-100 characters
   ✓ email: Required, valid format, unique in database
   ✓ password: Required, strong (8+ chars recommended)
   
   SUCCESS RESPONSE (201 Created):
   {
     "user": {
       "_id": "507f1f77bcf86cd799439011",
       "name": "John Doe",
       "email": "john@example.com",
       "createdAt": "2024-01-15T10:30:00.000Z"
     },
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1..."
   }
   
   ERRORS:
   400 Bad Request:
   - { "error": "All fields required" }
   - { "error": "Invalid email format" }
   - { "error": "Email already registered" }
   
   500 Internal Server Error:
   - { "error": "Server error during registration" }
   
   BACKEND FLOW:
   1. Validate inputs (name, email, password)
   2. Check if email already exists
   3. Hash password with bcryptjs (10 salt rounds)
   4. Create user document in MongoDB
   5. Generate JWT token
   6. Return user and token


2. LOGIN
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: POST /api/auth/login                                      │
   │ Public: YES (No authentication required)                            │
   │ Purpose: Authenticate user and get JWT token                        │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   POST /api/auth/login
   Content-Type: application/json
   
   {
     "email": "john@example.com",
     "password": "SecurePass@123"
   }
   
   VALIDATION:
   ✓ email: Required, must exist in database
   ✓ password: Required, must match hashed password
   
   SUCCESS RESPONSE (200 OK):
   {
     "user": {
       "_id": "507f1f77bcf86cd799439011",
       "name": "John Doe",
       "email": "john@example.com",
       "createdAt": "2024-01-15T10:30:00.000Z"
     },
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1..."
   }
   
   ERRORS:
   400 Bad Request:
   - { "error": "Email and password required" }
   - { "error": "Invalid email or password" }
   
   500 Internal Server Error:
   - { "error": "Server error during login" }
   
   BACKEND FLOW:
   1. Validate inputs (email, password required)
   2. Find user by email
   3. Compare provided password with hashed password using bcryptjs
   4. If match: Generate JWT token, return user + token
   5. If no match: Return 400 error
   
   FRONTEND ACTION:
   1. Receive token and user
   2. Store token in localStorage
   3. Store user in auth context
   4. Setup axios to include token in future requests
   5. Redirect to dashboard


3. GET CURRENT USER
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: GET /api/auth/me                                          │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Get logged-in user's profile                               │
   │ Auth Middleware: YES                                                │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   GET /api/auth/me
   Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   
   SUCCESS RESPONSE (200 OK):
   {
     "_id": "507f1f77bcf86cd799439011",
     "name": "John Doe",
     "email": "john@example.com",
     "createdAt": "2024-01-15T10:30:00.000Z"
   }
   
   ERRORS:
   401 Unauthorized:
   - { "error": "No token provided" }
   - { "error": "Invalid token" }
   - { "error": "Token expired" }
   
   BACKEND FLOW:
   1. Auth middleware verifies JWT token
   2. Extracts userId from token payload
   3. Finds user in database
   4. Returns user data (without password)
   
   USE CASE:
   - Validate token on app load
   - Refresh user data
   - Verify user is still authenticated


═══════════════════════════════════════════════════════════════════════════════
  MEDICINE ENDPOINTS (/api/medicines)
═══════════════════════════════════════════════════════════════════════════════

1. GET ALL MEDICINES
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: GET /api/medicines                                        │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Get all medicines for logged-in user                       │
   │ Auth Middleware: YES                                                │
   │ Pagination: Optional (limit, page query parameters)                 │
   │ Filtering: Optional (status, timing query parameters)               │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST VARIATIONS:
   
   a) Get all medicines:
      GET /api/medicines
      Authorization: Bearer <token>
   
   b) Get active medicines only:
      GET /api/medicines?status=Active
      Authorization: Bearer <token>
   
   c) Get medicines with specific timing:
      GET /api/medicines?timing=Morning
      Authorization: Bearer <token>
   
   d) Get with pagination:
      GET /api/medicines?page=1&limit=10
      Authorization: Bearer <token>
   
   SUCCESS RESPONSE (200 OK):
   [
     {
       "_id": "507f1f77bcf86cd799439012",
       "userId": "507f1f77bcf86cd799439011",
       "medicineName": "Aspirin",
       "dosage": "500mg",
       "timing": "Morning",
       "frequency": "Daily",
       "startDate": "2024-01-01T00:00:00.000Z",
       "endDate": null,
       "notes": "Take with water after breakfast",
       "status": "Active",
       "createdAt": "2024-01-15T10:35:00.000Z"
     },
     {
       "_id": "507f1f77bcf86cd799439013",
       "userId": "507f1f77bcf86cd799439011",
       "medicineName": "Vitamin D",
       "dosage": "1000IU",
       "timing": "Morning",
       "frequency": "Daily",
       "startDate": "2024-01-05T00:00:00.000Z",
       "endDate": null,
       "notes": "Take with meals",
       "status": "Active",
       "createdAt": "2024-01-15T10:36:00.000Z"
     }
   ]
   
   ERRORS:
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   500 Internal Server Error:
   - { "error": "Failed to fetch medicines" }
   
   BACKEND FLOW:
   1. Auth middleware validates token → Extract userId
   2. Query MongoDB: Find medicines with { userId }
   3. Apply filters if provided (status, timing)
   4. Apply pagination if provided
   5. Return array of medicines


2. GET SINGLE MEDICINE
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: GET /api/medicines/:id                                    │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Get details of specific medicine                           │
   │ Auth Middleware: YES                                                │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   GET /api/medicines/507f1f77bcf86cd799439012
   Authorization: Bearer <token>
   
   PARAMETERS:
   - id: Medicine ObjectId (required, must be valid MongoDB ID)
   
   SUCCESS RESPONSE (200 OK):
   {
     "_id": "507f1f77bcf86cd799439012",
     "userId": "507f1f77bcf86cd799439011",
     "medicineName": "Aspirin",
     "dosage": "500mg",
     "timing": "Morning",
     "frequency": "Daily",
     "startDate": "2024-01-01T00:00:00.000Z",
     "endDate": null,
     "notes": "Take with water after breakfast",
     "status": "Active",
     "createdAt": "2024-01-15T10:35:00.000Z"
   }
   
   ERRORS:
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   403 Forbidden:
   - { "error": "Not authorized to access this medicine" }
     (User trying to access another user's medicine)
   
   404 Not Found:
   - { "error": "Medicine not found" }
   
   AUTHORIZATION CHECK:
   - Backend verifies the medicine.userId matches req.userId
   - Prevents users from seeing other users' medicines
   
   BACKEND FLOW:
   1. Auth middleware validates token → Extract userId
   2. Find medicine by ID
   3. Check if medicine exists
   4. Check if medicine.userId === req.userId
   5. Return medicine details


3. CREATE MEDICINE
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: POST /api/medicines                                       │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Add new medicine for user                                  │
   │ Auth Middleware: YES                                                │
   │ Returns: 201 Created with new medicine data                         │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   POST /api/medicines
   Authorization: Bearer <token>
   Content-Type: application/json
   
   {
     "medicineName": "Aspirin",
     "dosage": "500mg",
     "timing": "Morning",
     "frequency": "Daily",
     "startDate": "2024-01-15",
     "endDate": null,
     "notes": "Take with water after breakfast",
     "status": "Active"
   }
   
   REQUIRED FIELDS:
   - medicineName: String (1-100 chars)
   - dosage: String (e.g., "500mg")
   - timing: Enum ["Morning", "Afternoon", "Night"]
   - frequency: Enum ["Daily", "Weekly", "Monthly"]
   - startDate: Date (YYYY-MM-DD format)
   
   OPTIONAL FIELDS:
   - endDate: Date (YYYY-MM-DD format)
   - notes: String (max 500 chars)
   - status: Enum ["Active", "Inactive"] (default: "Active")
   
   SUCCESS RESPONSE (201 Created):
   {
     "_id": "507f1f77bcf86cd799439012",
     "userId": "507f1f77bcf86cd799439011",
     "medicineName": "Aspirin",
     "dosage": "500mg",
     "timing": "Morning",
     "frequency": "Daily",
     "startDate": "2024-01-15T00:00:00.000Z",
     "endDate": null,
     "notes": "Take with water after breakfast",
     "status": "Active",
     "createdAt": "2024-01-15T10:35:00.000Z"
   }
   
   ERRORS:
   400 Bad Request:
   - { "error": "Medicine name is required" }
   - { "error": "Invalid timing. Must be Morning, Afternoon, or Night" }
   - { "error": "Start date must be today or later" }
   
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   BACKEND FLOW:
   1. Auth middleware validates token → Extract userId
   2. Validate all required fields
   3. Validate field values (enum checks, date validation)
   4. Create Mongoose document with userId
   5. Save to MongoDB
   6. Return created medicine with 201 status
   
   FRONTEND FLOW:
   1. Form validation on client-side
   2. Submit form → Call medicineAPI.create(data)
   3. Axios adds token to Authorization header
   4. Receive response
   5. Add medicine to state
   6. Refresh medicine list
   7. Show success message


4. UPDATE MEDICINE
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: PUT /api/medicines/:id                                    │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Update existing medicine                                   │
   │ Auth Middleware: YES                                                │
   │ Returns: 200 OK with updated medicine data                          │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   PUT /api/medicines/507f1f77bcf86cd799439012
   Authorization: Bearer <token>
   Content-Type: application/json
   
   {
     "medicineName": "Aspirin Plus",
     "dosage": "600mg",
     "timing": "Afternoon",
     "frequency": "Twice Daily",
     "notes": "Updated notes"
   }
   
   NOTE: Only send fields you want to update
   
   SUCCESS RESPONSE (200 OK):
   {
     "_id": "507f1f77bcf86cd799439012",
     "userId": "507f1f77bcf86cd799439011",
     "medicineName": "Aspirin Plus",
     "dosage": "600mg",
     "timing": "Afternoon",
     "frequency": "Twice Daily",
     "startDate": "2024-01-15T00:00:00.000Z",
     "endDate": null,
     "notes": "Updated notes",
     "status": "Active",
     "createdAt": "2024-01-15T10:35:00.000Z",
     "updatedAt": "2024-01-15T14:45:00.000Z"
   }
   
   ERRORS:
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   403 Forbidden:
   - { "error": "Not authorized to update this medicine" }
   
   404 Not Found:
   - { "error": "Medicine not found" }
   
   AUTHORIZATION CHECK:
   - Verify medicine.userId === req.userId
   
   BACKEND FLOW:
   1. Auth middleware validates token
   2. Find medicine by ID
   3. Check authorization (userId match)
   4. Validate update fields
   5. Update medicine document
   6. Save to MongoDB
   7. Return updated medicine


5. DELETE MEDICINE
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: DELETE /api/medicines/:id                                 │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Delete medicine                                            │
   │ Auth Middleware: YES                                                │
   │ Returns: 200 OK with deleted medicine data                          │
   │ Note: Could implement soft delete (mark as inactive)                │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   DELETE /api/medicines/507f1f77bcf86cd799439012
   Authorization: Bearer <token>
   
   SUCCESS RESPONSE (200 OK):
   {
     "message": "Medicine deleted successfully",
     "medicine": {
       "_id": "507f1f77bcf86cd799439012",
       "medicineName": "Aspirin",
       ...
     }
   }
   
   ERRORS:
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   403 Forbidden:
   - { "error": "Not authorized to delete this medicine" }
   
   404 Not Found:
   - { "error": "Medicine not found" }
   
   AUTHORIZATION CHECK:
   - Verify medicine.userId === req.userId
   
   BACKEND FLOW:
   1. Auth middleware validates token
   2. Find medicine by ID
   3. Check authorization
   4. Delete medicine from MongoDB
   5. Return success response
   
   CONSIDERATION:
   - Hard delete: Removes all tracking records associated
   - Soft delete: Mark as inactive (easier to recover)
   - Current implementation: Hard delete (can be changed)


═══════════════════════════════════════════════════════════════════════════════
  TRACKING ENDPOINTS (/api/tracking)
═══════════════════════════════════════════════════════════════════════════════

1. RECORD MEDICINE INTAKE
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: POST /api/tracking                                        │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Record whether medicine was taken on specific date         │
   │ Auth Middleware: YES                                                │
   │ Returns: 201 Created with tracking record                           │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   POST /api/tracking
   Authorization: Bearer <token>
   Content-Type: application/json
   
   {
     "medicineId": "507f1f77bcf86cd799439012",
     "date": "2024-01-15",
     "takenStatus": "Taken"
   }
   
   REQUIRED FIELDS:
   - medicineId: Valid medicine ObjectId
   - date: Date (YYYY-MM-DD format)
   - takenStatus: Enum ["Taken", "Missed", "Not Applicable"]
   
   SUCCESS RESPONSE (201 Created):
   {
     "_id": "507f1f77bcf86cd799439014",
     "medicineId": "507f1f77bcf86cd799439012",
     "userId": "507f1f77bcf86cd799439011",
     "date": "2024-01-15T00:00:00.000Z",
     "takenStatus": "Taken",
     "createdAt": "2024-01-15T14:30:00.000Z"
   }
   
   ERRORS:
   400 Bad Request:
   - { "error": "Medicine ID and status required" }
   - { "error": "Invalid status. Must be Taken, Missed, or Not Applicable" }
   
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   404 Not Found:
   - { "error": "Medicine not found" }
   
   BACKEND FLOW:
   1. Auth middleware validates token
   2. Verify medicine belongs to user
   3. Create/update tracking record
   4. Save to MongoDB
   5. Return tracking entry


2. GET TODAY'S TRACKING
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: GET /api/tracking/today                                   │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Get today's medicines and tracking status                  │
   │ Auth Middleware: YES                                                │
   │ Returns: 200 OK with today's medicines and status                   │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST:
   GET /api/tracking/today
   Authorization: Bearer <token>
   
   SUCCESS RESPONSE (200 OK):
   {
     "date": "2024-01-15T00:00:00.000Z",
     "medicines": [
       {
         "medicine": {
           "_id": "507f1f77bcf86cd799439012",
           "medicineName": "Aspirin",
           "dosage": "500mg",
           "timing": "Morning"
         },
         "status": "Taken",
         "trackingId": "507f1f77bcf86cd799439014"
       },
       {
         "medicine": {
           "_id": "507f1f77bcf86cd799439013",
           "medicineName": "Vitamin D",
           "dosage": "1000IU",
           "timing": "Morning"
         },
         "status": null,  // Not tracked yet
         "trackingId": null
       }
     ]
   }
   
   ERRORS:
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   BACKEND FLOW:
   1. Auth middleware validates token
   2. Get today's date
   3. Find all active medicines for user
   4. For each medicine, find tracking entry for today
   5. Return combined data showing which medicines are taken


3. GET TRACKING HISTORY
   ┌─────────────────────────────────────────────────────────────────────┐
   │ Endpoint: GET /api/tracking/history                                 │
   │ Public: NO (Requires valid JWT token)                               │
   │ Purpose: Get all tracking records for user                          │
   │ Auth Middleware: YES                                                │
   │ Filtering: Optional (dateFrom, dateTo, medicineId)                  │
   │ Returns: 200 OK with tracking history                               │
   └─────────────────────────────────────────────────────────────────────┘
   
   REQUEST VARIATIONS:
   
   a) Get all tracking:
      GET /api/tracking/history
      Authorization: Bearer <token>
   
   b) Get tracking for specific date range:
      GET /api/tracking/history?dateFrom=2024-01-01&dateTo=2024-01-31
      Authorization: Bearer <token>
   
   c) Get tracking for specific medicine:
      GET /api/tracking/history?medicineId=507f1f77bcf86cd799439012
      Authorization: Bearer <token>
   
   SUCCESS RESPONSE (200 OK):
   [
     {
       "_id": "507f1f77bcf86cd799439014",
       "medicineId": "507f1f77bcf86cd799439012",
       "medicineName": "Aspirin",
       "date": "2024-01-15T00:00:00.000Z",
       "takenStatus": "Taken",
       "createdAt": "2024-01-15T14:30:00.000Z"
     },
     {
       "_id": "507f1f77bcf86cd799439015",
       "medicineId": "507f1f77bcf86cd799439012",
       "medicineName": "Aspirin",
       "date": "2024-01-16T00:00:00.000Z",
       "takenStatus": "Missed",
       "createdAt": "2024-01-16T14:30:00.000Z"
     },
     {
       "_id": "507f1f77bcf86cd799439016",
       "medicineId": "507f1f77bcf86cd799439013",
       "medicineName": "Vitamin D",
       "date": "2024-01-15T00:00:00.000Z",
       "takenStatus": "Taken",
       "createdAt": "2024-01-15T14:30:00.000Z"
     }
   ]
   
   ERRORS:
   401 Unauthorized:
   - { "error": "Invalid token" }
   
   BACKEND FLOW:
   1. Auth middleware validates token
   2. Query tracking with { userId: req.userId }
   3. Apply filters if provided (date range, medicineId)
   4. Populate medicine details
   5. Sort by date (most recent first)
   6. Return tracking records


═══════════════════════════════════════════════════════════════════════════════
  HEALTH CHECK ENDPOINT
═══════════════════════════════════════════════════════════════════════════════

GET /api/health

   PURPOSE: Check if backend is running and connected to database
   
   SUCCESS RESPONSE (200 OK):
   {
     "status": "Server is running",
     "database": "Connected",
     "timestamp": "2024-01-15T10:30:00.000Z"
   }
   
   FAILURE RESPONSE:
   {
     "status": "Server running, database disconnected"
   }
   
   USE CASE: Monitor health before making API calls


═══════════════════════════════════════════════════════════════════════════════
  ERROR RESPONSE STANDARD FORMAT
═══════════════════════════════════════════════════════════════════════════════

All errors follow this format:

{
  "error": "Description of what went wrong",
  "status": HTTP_STATUS_CODE,
  "timestamp": "ISO_DATE_STRING"
}

COMMON HTTP STATUS CODES:

200 OK              - Request succeeded
201 Created         - Resource created successfully
400 Bad Request     - Invalid input or validation failed
401 Unauthorized    - No token or invalid token
403 Forbidden       - Authenticated but not authorized
404 Not Found       - Resource doesn't exist
409 Conflict        - Resource already exists (e.g., email)
500 Internal Server - Unexpected server error


═══════════════════════════════════════════════════════════════════════════════
  AUTHENTICATION HEADER FORMAT
═══════════════════════════════════════════════════════════════════════════════

All protected endpoints require:

Authorization: Bearer <JWT_TOKEN>

Example:
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJpYXQiOjE2NDMyMzQ2MDB9.ABC123XYZ789...

HOW TO GET TOKEN:
1. Call POST /api/auth/register or POST /api/auth/login
2. Token returned in response
3. Store in localStorage
4. Include in Authorization header for all protected requests
5. Axios interceptor automatically adds it


═══════════════════════════════════════════════════════════════════════════════
  PAGINATION EXAMPLE
═══════════════════════════════════════════════════════════════════════════════

Query Parameters:
- page: Page number (default: 1)
- limit: Items per page (default: 20)

Example:
GET /api/medicines?page=2&limit=10

Returns items 11-20 from all medicines

Calculation:
skip = (page - 1) * limit = (2 - 1) * 10 = 10 items skipped


═══════════════════════════════════════════════════════════════════════════════
  FILTERING EXAMPLE
═══════════════════════════════════════════════════════════════════════════════

GET /api/medicines?status=Active&timing=Morning

Returns only:
- Medicines with status "Active"
- AND timing "Morning"


═══════════════════════════════════════════════════════════════════════════════
  TESTING ENDPOINTS WITH CURL
═══════════════════════════════════════════════════════════════════════════════

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"Test@123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Test@123"}'

# Get medicines (with token)
curl -X GET http://localhost:5000/api/medicines \
  -H "Authorization: Bearer <TOKEN>"

# Create medicine
curl -X POST http://localhost:5000/api/medicines \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"medicineName":"Aspirin","dosage":"500mg","timing":"Morning",...}'


═══════════════════════════════════════════════════════════════════════════════
  ENDPOINT SUMMARY TABLE
═══════════════════════════════════════════════════════════════════════════════

Auth Endpoints:
┌─────────────────────┬──────────┬────────────┬─────────────────────────┐
│ Endpoint            │ Method   │ Auth Req   │ Purpose                 │
├─────────────────────┼──────────┼────────────┼─────────────────────────┤
│ /api/auth/register  │ POST     │ NO         │ Register user           │
│ /api/auth/login     │ POST     │ NO         │ Login user              │
│ /api/auth/me        │ GET      │ YES        │ Get current user        │
└─────────────────────┴──────────┴────────────┴─────────────────────────┘

Medicine Endpoints:
┌─────────────────────┬──────────┬────────────┬─────────────────────────┐
│ Endpoint            │ Method   │ Auth Req   │ Purpose                 │
├─────────────────────┼──────────┼────────────┼─────────────────────────┤
│ /api/medicines      │ GET      │ YES        │ Get all medicines       │
│ /api/medicines/:id  │ GET      │ YES        │ Get one medicine        │
│ /api/medicines      │ POST     │ YES        │ Create medicine         │
│ /api/medicines/:id  │ PUT      │ YES        │ Update medicine         │
│ /api/medicines/:id  │ DELETE   │ YES        │ Delete medicine         │
└─────────────────────┴──────────┴────────────┴─────────────────────────┘

Tracking Endpoints:
┌─────────────────────┬──────────┬────────────┬─────────────────────────┐
│ Endpoint            │ Method   │ Auth Req   │ Purpose                 │
├─────────────────────┼──────────┼────────────┼─────────────────────────┤
│ /api/tracking       │ POST     │ YES        │ Record intake           │
│ /api/tracking/today │ GET      │ YES        │ Get today's status      │
│ /api/tracking/...   │ GET      │ YES        │ Get history             │
└─────────────────────┴──────────┴────────────┴─────────────────────────┘

*/

module.exports = {
  totalEndpoints: 12,
  publicEndpoints: 2,
  protectedEndpoints: 10,
  authMethods: ["register", "login", "getMe"],
  medicineMethods: ["getAll", "getById", "create", "update", "delete"],
  trackingMethods: ["record", "getToday", "getHistory"]
};
